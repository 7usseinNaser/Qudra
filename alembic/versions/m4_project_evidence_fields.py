"""Persist project technologies and contribution details used by PROJECT evidence.

The legacy h5c6d7e8f9g0 revision is now a no-op. On databases where that
revision had already run, the columns exist as TEXT; on fresh databases they
do not exist. Both cases are handled here so the final schema is JSONB.
"""

from alembic import context, op
import sqlalchemy as sa
from sqlalchemy.dialects.postgresql import JSONB

revision = "m4_project_evidence_fields"
down_revision = "m3_user_social_profiles"
branch_labels = None
depends_on = None


def _column_type():
    return sa.JSON().with_variant(JSONB(), "postgresql")


def _add_or_convert(column_name: str) -> None:
    if context.is_offline_mode():
        # Offline mode generates the clean fresh-install DDL. Conditional
        # conversion is only needed for databases that already ran h5.
        op.add_column(
            "projects",
            sa.Column(
                column_name,
                _column_type(),
                nullable=False,
                server_default=sa.text("'[]'"),
            ),
        )
        return

    bind = op.get_bind()
    existing_columns = {column["name"] for column in sa.inspect(bind).get_columns("projects")}
    if column_name not in existing_columns:
        op.add_column(
            "projects",
            sa.Column(
                column_name,
                _column_type(),
                nullable=False,
                server_default=sa.text("'[]'"),
            ),
        )
        return

    if bind.dialect.name == "postgresql":
        op.execute(
            f"""
            DO $$
            DECLARE
                current_type text;
            BEGIN
                SELECT format_type(a.atttypid, a.atttypmod)
                  INTO current_type
                  FROM pg_attribute a
                  JOIN pg_class c ON c.oid = a.attrelid
                  JOIN pg_namespace n ON n.oid = c.relnamespace
                 WHERE c.relname = 'projects'
                   AND n.nspname = current_schema()
                   AND a.attname = '{column_name}'
                   AND NOT a.attisdropped;

                CREATE OR REPLACE FUNCTION pg_temp.qudra_text_array(v text) RETURNS jsonb AS $fn$
                BEGIN
                    IF v IS NULL THEN
                        RETURN '[]'::jsonb;
                    END IF;
                    BEGIN
                        IF jsonb_typeof(v::jsonb) = 'array' THEN
                            RETURN v::jsonb;
                        END IF;
                    EXCEPTION WHEN invalid_text_representation THEN
                        NULL;
                    END;
                    RETURN jsonb_build_array(v);
                END;
                $fn$ LANGUAGE plpgsql;

                IF current_type IS DISTINCT FROM 'jsonb' THEN
                    ALTER TABLE projects
                        ALTER COLUMN {column_name} TYPE JSONB
                        USING pg_temp.qudra_text_array({column_name});
                END IF;

                UPDATE projects SET {column_name} = '[]'::jsonb WHERE {column_name} IS NULL;
                ALTER TABLE projects ALTER COLUMN {column_name} SET DEFAULT '[]'::jsonb;
                ALTER TABLE projects ALTER COLUMN {column_name} SET NOT NULL;
            END $$;
            """
        )


def upgrade() -> None:
    _add_or_convert("technologies")
    _add_or_convert("contribution")


def downgrade() -> None:
    op.drop_column("projects", "contribution")
    op.drop_column("projects", "technologies")
