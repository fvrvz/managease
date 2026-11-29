import { createSignal, JSX, Show } from 'solid-js';
import Sidebar from './Sidebar';
import Topbar from './Topbar';
import { IssueForm } from '@/components/issue/IssueForm';
import { currentProject, projects } from '@/stores/project.store';
import { ToastProvider } from '@/components/ui/Toast';

export const AppLayout = (props: { children?: JSX.Element }) => {
  const [collapsed, setCollapsed] = createSignal(false);
  const [mobileMenuOpen, setMobileMenuOpen] = createSignal(false);
  const [createIssueOpen, setCreateIssueOpen] = createSignal(false);

  return (
    <ToastProvider>
      <div class="min-h-dvh bg-slate-50 flex flex-col font-sans text-slate-800 overflow-x-clip">
        {/* Sidebar */}
        <Sidebar
          collapsed={collapsed()}
          mobileOpen={mobileMenuOpen()}
          onCloseMobile={() => setMobileMenuOpen(false)}
          onToggle={() => setCollapsed(!collapsed())}
          onCreateIssueClick={() => setCreateIssueOpen(true)}
        />

        {/* Topbar */}
        <Topbar
          sidebarCollapsed={collapsed()}
          onOpenMobileMenu={() => setMobileMenuOpen(true)}
          onCreateIssueClick={() => setCreateIssueOpen(true)}
        />

        {/* Main Content Area */}
        <main
          class={`mt-16 flex-1 p-3 sm:p-6 min-w-0 transition-all duration-300 ${
            collapsed() ? 'lg:ml-16' : 'lg:ml-64'
          }`}
        >
          <div class="w-full min-w-0">
            {props.children}
          </div>
        </main>

        {/* Global Quick Create Issue Modal */}
        <Show when={createIssueOpen()}>
          <IssueForm
            open={createIssueOpen()}
            onClose={() => setCreateIssueOpen(false)}
            projectId={currentProject()?.id || (projects.length > 0 ? projects[0].id : undefined)}
          />
        </Show>
      </div>
    </ToastProvider>
  );
};
export default AppLayout;

