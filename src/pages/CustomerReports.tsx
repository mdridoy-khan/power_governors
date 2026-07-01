import React, { useEffect, useState } from "react";
import { Pagination } from "@/components/shared/paination";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { cn } from "@/utils/cn";
import { useParams } from "react-router-dom";
import useAuthAxios from "@/hooks/useAuthAxios";
import { Button } from "@/components/ui/button";
import AuditChangesModal from "@/components/reports/report-modal-contents/AuditChangesModal";

const CustomerReports = () => {

  const { module_name } = useParams();
  const axios = useAuthAxios();

  const [data, setData] = useState<any[]>([]);
  const [openModal, setOpenModal] = useState(false);
  const [selectedAudit, setSelectedAudit] = useState<any>(null);

  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  const itemsPerPage = 10;

  useEffect(() => {

    if (!module_name) return;

    axios
      .get(`/audits/view?module_name=${module_name}`)
      .then((res) => {
        setData(res.data.data);
      })
      .catch((err) => {
        console.log(err);
      });

  }, [module_name]);




  const filteredData = data.filter((item) => {

    const keyword = search.toLowerCase();

    return (
      item.module_name?.toLowerCase().includes(keyword) ||
      item.action_type?.toLowerCase().includes(keyword) ||
      item?.user?.name?.toLowerCase().includes(keyword) ||
      item?.user?.email?.toLowerCase().includes(keyword) ||
      item.ip_address?.toLowerCase().includes(keyword)
    );

  });


  const totalPages = Math.ceil(filteredData.length / itemsPerPage);

  const paginatedData = filteredData.slice(
    (page - 1) * itemsPerPage,
    page * itemsPerPage
  );

  return (

    <div className="space-y-6">

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900 tracking-tight">
            Reports
          </h1>
          <p className="text-sm text-gray-500 mt-1 max-w-2xl">
            This report shows audit activity across system modules.
            View each module’s report to monitor operations and track changes.
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs text-gray-500">
          <span className="bg-gray-100 px-3 py-1 rounded-md">
            Updated: Just now
          </span>
        </div>
      </div>

      {/* Search */}
      <div className="relative overflow-x-auto bg-white shadow-xs border border-default border-b-0 rounded-t-sm">
        <div className="p-4 flex justify-end">

          <input
            type="text"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            className="block w-full md:w-xs px-3 py-2 border text-sm rounded-sm"
            placeholder="Search"
          />

        </div>
      </div>

      {/* Table */}
      <Table className="border border-gray-200 bg-white shadow-sm">

        <TableHeader>
          <TableRow className="border-b border-gray-200">
            {[
              "Module Name",
              "Action Type",
              "Team Name",
              "Team Email",
              "IP Address",
              "Action",
            ].map((h, i) => (

              <TableHead
                key={i}
                className="text-sm px-4 py-3 border-r border-gray-200"
              >
                <div className={cn("flex items-center gap-1")}>
                  {h}
                </div>
              </TableHead>

            ))}
          </TableRow>
        </TableHeader>

        <TableBody>

          {paginatedData.length > 0 ? (

            paginatedData.map((item) => (

              <TableRow
                key={item.id}
                className="border-b border-gray-200 hover:bg-gray-50"
              >

                <TableCell className="px-4 py-3 text-sm border-r">
                  {item.module_name}
                </TableCell>

                <TableCell className="px-4 py-3 text-sm border-r">
                  {item.action_type}
                </TableCell>

                <TableCell className="px-4 py-3 text-sm border-r">
                  {item?.user?.name}
                </TableCell>

                <TableCell className="px-4 py-3 text-sm border-r">
                  {item?.user?.email}
                </TableCell>

                <TableCell className="px-4 py-3 text-sm border-r">
                  {item.ip_address}
                </TableCell>

                <TableCell className="px-4 py-3 text-sm">

                  <Button
                    onClick={() => {
                      setSelectedAudit(item);
                      setOpenModal(true);
                    }}
                  >
                    Changes
                  </Button>

                </TableCell>

              </TableRow>

            ))

          ) : (

            <TableRow>
              <TableCell colSpan={6} className="text-center py-6">
                No records found
              </TableCell>
            </TableRow>

          )}

        </TableBody>

      </Table>

      {/* Modal */}
      {openModal && (
        <AuditChangesModal
          handleClose={() => setOpenModal(false)}
          data={selectedAudit}
        />
      )}

      {/* Pagination */}
      <Pagination
        page={page}
        totalPages={totalPages}
        setPage={setPage}
      />

    </div>

  );

};

export default CustomerReports;