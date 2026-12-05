
import { Outlet } from 'react-router-dom';
import Header from './Header';
import Sidebar from './Sidebar';

const Layout = () => {
  return (
    <div className="h-screen flex flex-col overflow-hidden bg-gray-100">

      <Header />

      <div className="flex flex-1 min-h-0">

        <Sidebar />

        <main className="flex-1 min-w-0 overflow-y-auto p-4">
          <Outlet />
        </main>

      </div>

    </div>
  );
};

export default Layout;
