/**
 * RedirectTo: يحوّل مساراً قديماً مكرراً إلى صفحته الجديدة مع الحفاظ على :id (UIUX 2026-11-14).
 * مثال: <RedirectTo to="/company/candidates/:id" /> على المسار /candidates/:id
 */
import { Navigate, generatePath, useParams } from 'react-router-dom';

export function RedirectTo({ to }: { to: string }) {
  const params = useParams();
  return <Navigate to={generatePath(to, params)} replace />;
}
