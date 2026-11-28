import { useTranslation } from '@i18n';
import { Page } from '@components';
import { Outlet } from 'react-router-dom';

export function DevtoolsRoot() {
  const { t } = useTranslation();
  return (
    <Page>
      <Page.TopBar title={t('ui.nav.devtools', 'Devtools')}>
        <Page.Nav>
          <Page.NavItem
            title={t('ui.devtools.colors', 'Colors')}
            to="/devtools/colors"
          />
        </Page.Nav>
      </Page.TopBar>
      <Page.Content>
        <Outlet />
      </Page.Content>
    </Page>
  );
}
