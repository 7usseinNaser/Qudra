/** خصائص لوحة التبويب (النمط داخل الصفحة في Tabs.tsx) */
export function tabPanelProps(id: string, idPrefix = 'tab') {
  return {
    role: 'tabpanel' as const,
    id: `${idPrefix}-panel-${id}`,
    'aria-labelledby': `${idPrefix}-${id}`,
    tabIndex: 0,
  }
}
