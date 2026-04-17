import MainLayout from "../layouts/MainLayout";

function Dashboard() {

  const data = {
    total_barang: 100,
    total_stok: 500,
    total_stok_akhir: 450,
    total_keluar: 50
  };

  return (
    <MainLayout>

      <div className="row">

        <div className="col-xl-3 col-md-6 mb-4">
          <div className="card shadow h-100 py-2">
            <div className="card-body">
              <div>Total Barang</div>
              <div>{data.total_barang}</div>
            </div>
          </div>
        </div>

        <div className="col-xl-3 col-md-6 mb-4">
          <div className="card shadow h-100 py-2">
            <div className="card-body">
              <div>Total Stok</div>
              <div>{data.total_stok}</div>
            </div>
          </div>
        </div>

      </div>

    </MainLayout>
  );
}

export default Dashboard;