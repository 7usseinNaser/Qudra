import React from 'react';
import { useLocation } from 'react-router-dom';
import { Tabs, type TabItem } from '../../../components/patterns/Tabs';
import { ROUTES } from '../../../constants/routes';

export const M12AnchorNav: React.FC = () => {
  const location = useLocation();

  const items: TabItem[] = [
    { id: 'overview', label: 'جلسات التحقق', href: ROUTES.M12_OVERVIEW },
    { id: 'results', label: 'سجل المقابلات', href: ROUTES.M12_RESULTS },
    { id: 'create', label: 'جدولة مقابلة', href: ROUTES.M12_CREATE },
  ];

  const currentTab = items.find((item) => item.href === location.pathname)?.id || 'overview';

  return (
    <div style={{ marginBottom: 'var(--s-4)' }}>
      <Tabs
        items={items}
        value={currentTab}
        label="أقسام التحقق الشفهي"
      />
    </div>
  );
};

export default M12AnchorNav;
