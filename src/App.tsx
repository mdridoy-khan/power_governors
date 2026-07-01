import { Route, Routes } from 'react-router-dom';
import AdminLayout from './layouts/AdminLayout';
import Dashboard from './pages/Dashboard';

import ForgotPassword from './authentication/ForgotPassword';
import SignIn from './authentication/SignIn';
import Register from './authentication/SignUp';
import StockMovementTable from './components/inventory/stock-movement-logs';
import { NavContextProvider } from './context/nav-context';
import PrimaryLayout from './layouts/primary-layout';
import SecondaryLayout from './layouts/secondary-layout';
import Analytics from './pages/Analytics';
import BranchTransferPage from './pages/branch-transfer';
import Customer from './pages/customer';
import Products from './pages/products';
import Purchases from './pages/purchase';
import Sales from './pages/sales';
import Settings from './pages/Settings';
import SingleCustomer from './pages/single-customer';
import Suppliers from './pages/suppliers';
import Tasks from './pages/Tasks';
import Team from './pages/team';
import Ticket from './pages/ticket';
import Wallet from './pages/Wallet';
import Works from './pages/Works';
import Transactions from './pages/transactions';
import TransactionCharts from './pages/transaction-chart';
import Dealers from './pages/dealers';
import MarketPlace from './pages/marketplace';
import SpeedLimiters from "./pages/speed-limiter";
import Reports from "./pages/reports";
import Account from './pages/Account';
import ProtectedRouteProvider from './providers/protected-route-provider';
import CustomerReports from './pages/CustomerReports';

const App = () => {
    return (
        <NavContextProvider>
            <Routes>
                <Route element={<ProtectedRouteProvider><AdminLayout /></ProtectedRouteProvider>}>
                    <Route path="/app" element={<SecondaryLayout />}>
                        <Route path="/app/inventory/products" element={<Products />} />
                        <Route
                            path="/app/inventory/inner-branch-transfer"
                            element={<BranchTransferPage />}
                        />
                        <Route
                            path="/app/inventory/stock-movement-logs"
                            element={<StockMovementTable />}
                        />
                        <Route path="/app/inventory/sales" element={<Sales />} />
                        <Route path="/app/customer" element={<Customer />} />
                        <Route path="/app/inventory/suppliers" element={<Suppliers />} />
                        <Route path="/app/inventory/purchases" element={<Purchases />} />
                        <Route path="/app/inventory/team" element={<Team />} />
                        <Route path="/app/inventory/dealers" element={<Dealers />} />
                        <Route path="/app/inventory/marketplace" element={<MarketPlace />} />
                        <Route path="/app/inventory/transactions" element={<Transactions />} />
                        <Route
                            path="/app/inventory/transactions-chart"
                            element={<TransactionCharts />}
                        />
                        <Route path="/app/inventory/reports" element={<Reports />} />
                        <Route path="/app/inventory/reports/customer/:module_name" element={<CustomerReports />} />
                    </Route>
                    <Route path="/" element={<ProtectedRouteProvider><PrimaryLayout /></ProtectedRouteProvider>}>
                        <Route path="/" element={<Dashboard />} />
                        <Route path="/analytics" element={<Analytics />} />
                        <Route path="/works" element={<Works />} />
                        <Route path="/tasks" element={<Tasks />} />
                        <Route path="/speed-limiters" element={<SpeedLimiters />} />
                        {/*  */}
                        <Route path="/ticket" element={<Ticket />} />
                        <Route path="/customer/:id" element={<SingleCustomer />} />
                        {/* <Route path="/accounts" element={<Accounts />} /> */}
                        <Route path="/wallet" element={<Wallet />} />
                        <Route path="/settings" element={<Settings />} />
                        <Route path="/account" element={<Account />} />
                    </Route>
                </Route>
                <Route path="/signin" element={<SignIn />} />
                <Route path="/sign-up" element={<Register />} />
                <Route path="/forgot-password" element={<ForgotPassword />} />

                <Route path="*" element={<h1>404 - Page Not Found</h1>} />
            </Routes>
        </NavContextProvider>
    );
};

export default App;
