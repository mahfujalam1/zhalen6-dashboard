import GrowthChartsDashboard from "../../component/Main/Dashboard/GrowthChartsDashboard";
import LagitCheckerStatus from "../../component/Main/Dashboard/LagitCheckerStatus";
import NewOrdersTable from "../../component/Main/Dashboard/NewOrderTable";
import Status from "../../component/Main/Dashboard/Status";
import ProductApproval from "../LagitChecker/ProductApproval";
const DashboardHome = () => {
  return (
    <section>
      <div className="px-3 ">
        {import.meta.env.VITE_ROLE === "LAGITCHECKER" ? (
          <div className="space-y-10">
            <LagitCheckerStatus/>
            <ProductApproval />
          </div>
        ) : (
          <div>
            <Status />
            <GrowthChartsDashboard />
            <NewOrdersTable />
          </div>
        )}
      </div>
    </section>
  );
};

export default DashboardHome;
