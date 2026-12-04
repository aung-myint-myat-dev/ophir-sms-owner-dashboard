import AdminLayout from "../../Layouts/AdminLayout";
import ContractForm from "./components/contract-form";

export default function Create() {
  return <ContractForm />;
}

Create.layout = (page) => <AdminLayout>{page}</AdminLayout>;
