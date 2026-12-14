import { Show } from 'solid-js';
import { Router, Route, Navigate, useIsRouting, type RouteSectionProps } from '@solidjs/router';
import { AppLayout } from '@/components/layout/AppLayout';
import { LoginPage } from '@/pages/auth/LoginPage';
import { RegisterPage } from '@/pages/auth/RegisterPage';
import { CallbackPage } from '@/pages/auth/CallbackPage';
import { ProjectsPage } from '@/pages/projects/ProjectsPage';
import { BoardPage } from '@/pages/board/BoardPage';
import { BacklogPage } from '@/pages/backlog/BacklogPage';
import { SprintsPage } from '@/pages/sprints/SprintsPage';
import { RoadmapPage } from '@/pages/roadmap/RoadmapPage';
import { ReportsPage } from '@/pages/reports/ReportsPage';
import { ImportPage } from '@/pages/settings/ImportPage';
import { WorkflowPage } from '@/pages/workflow/WorkflowPage';
import { SettingsPage } from '@/pages/settings/SettingsPage';
import { UserManagementPage } from '@/pages/users/UserManagementPage';
import { HiringPage } from '@/pages/hiring/HiringPage';

function RouterRoot(props: RouteSectionProps) {
  const isRouting = useIsRouting();

  return (
    <>
      <Show when={isRouting()}>
        <div
          role="progressbar"
          aria-label="Navigating"
          class="fixed top-0 left-0 right-0 z-[9999] h-1 bg-blue-500/20 overflow-hidden pointer-events-none"
        >
          <div class="h-full w-full bg-blue-600 animate-pulse origin-left" />
        </div>
      </Show>
      {props.children}
    </>
  );
}

export function App() {
  return (
    <Router root={RouterRoot}>
      {/* Public Auth Routes */}
      <Route path="/login" component={LoginPage} />
      <Route path="/register" component={RegisterPage} />
      <Route path="/auth/callback" component={CallbackPage} />

      {/* Authenticated Routes with Jira AppLayout */}
      <Route path="/" component={AppLayout}>
        <Route path="" component={() => <Navigate href="/projects" />} />
        <Route path="projects" component={ProjectsPage} />
        <Route path="projects/:projectKey" component={() => <Navigate href="board" />} />
        <Route path="projects/:projectKey/board" component={BoardPage} />
        <Route path="projects/:projectKey/backlog" component={BacklogPage} />
        <Route path="projects/:projectKey/sprints" component={SprintsPage} />
        <Route path="projects/:projectKey/roadmap" component={RoadmapPage} />
        <Route path="projects/:projectKey/workflow" component={WorkflowPage} />
        <Route path="projects/:projectKey/reports" component={ReportsPage} />
        <Route path="projects/:projectKey/users" component={UserManagementPage} />
        <Route path="projects/:projectKey/import" component={ImportPage} />
        <Route path="projects/:projectKey/settings" component={SettingsPage} />
        <Route path="hiring" component={HiringPage} />
      </Route>

      {/* Fallback */}
      <Route path="*404" component={() => <Navigate href="/projects" />} />
    </Router>
  );
}
export default App;

