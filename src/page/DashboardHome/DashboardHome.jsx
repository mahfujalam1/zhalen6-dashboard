import GrowthChartsDashboard from "../../component/Main/Dashboard/GrowthChartsDashboard";
import NewOrdersTable from "../../component/Main/Dashboard/NewOrderTable";
import Status from "../../component/Main/Dashboard/Status";
const DashboardHome = () => {
  return (
    <section>
      <div className="px-3 ">
        <Status />

        <GrowthChartsDashboard />
        <NewOrdersTable />
      </div>
    </section>
  );
};

export default DashboardHome;
