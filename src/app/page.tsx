import Image from "next/image";

export default function Home() {
  return (
    // <DashboardLayout title="Overview">
    <div className="space-y-6">
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex flex-row items-center justify-between space-y-0 pb-2">
            <div className="text-sm font-medium">Total Users</div>
            {/* <Users className="h-4 w-4 text-muted-foreground" /> */}
          </div>
          <div>
            <div className="text-2xl font-bold">2,847</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600">+12.5%</span> from last month
            </p>
          </div>
        </div>

        <div>
          <div className="flex flex-row items-center justify-between space-y-0 pb-2">
            <div className="text-sm font-medium">Revenue</div>
            {/* <DollarSign className="h-4 w-4 text-muted-foreground" /> */}
          </div>
          <div>
            <div className="text-2xl font-bold">$45,231</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600">+8.2%</span> from last month
            </p>
          </div>
        </div>

        <div>
          <div className="flex flex-row items-center justify-between space-y-0 pb-2">
            <div className="text-sm font-medium">Growth Rate</div>
            {/* <TrendingUp className="h-4 w-4 text-muted-foreground" /> */}
          </div>
          <div>
            <div className="text-2xl font-bold">23.4%</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600">+2.1%</span> from last month
            </p>
          </div>
        </div>

        <div>
          <div className="flex flex-row items-center justify-between space-y-0 pb-2">
            <div className="text-sm font-medium">Active Sessions</div>
            {/* <Activity className="h-4 w-4 text-muted-foreground" /> */}
          </div>
          <div>
            <div className="text-2xl font-bold">1,234</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-red-600">-3.2%</span> from last hour
            </p>
          </div>
        </div>
      </div>

      <div>
        <div>
          <div>Welcome to Your Dashboard</div>
        </div>
        <div>
          <div className="h-32 flex items-center justify-center bg-muted/20 rounded-lg">
            <div className="text-center">
              {/* <Home className="h-12 w-12 text-muted-foreground mx-auto mb-2" /> */}
              <p className="text-sm text-muted-foreground">
                Welcome to your dashboard overview
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
    // </DashboardLayout>
  );
}
