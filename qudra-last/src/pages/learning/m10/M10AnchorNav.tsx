import React from 'react';
import { useLocation } from 'react-router-dom';
import { Tabs, type TabItem } from '../../../components/patterns/Tabs';
import { ROUTES } from '../../../constants/routes';

export const M10AnchorNav: React.FC = () => {
  const location = useLocation();

  const items: TabItem[] = [
    { id: 'overview', label: 'المسارات المقترحة', href: ROUTES.M10_OVERVIEW },
    { id: 'results', label: 'سجل الدورات', href: ROUTES.M10_RESULTS },
    { id: 'create', label: 'إضافة دورة', href: ROUTES.M10_CREATE },
  ];

  const currentTab = items.find((item) => item.href === location.pathname)?.id || 'overview';

  return (
    <div style={{ marginBottom: 'var(--s-4)' }}>
      <Tabs
        items={items}
        value={currentTab}
        label="أقسام مسارات التعلم"
      />
    </div>
  );
};

export default M10AnchorNav;
