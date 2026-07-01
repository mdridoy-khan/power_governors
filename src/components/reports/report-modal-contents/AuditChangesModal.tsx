import ModalButtons from "@/components/shared/modal-buttons";
import { RxCross1 } from "react-icons/rx";

export default function AuditChangesModal({
  handleClose,
  data,
}: {
  handleClose: () => void;
  data: any;
}) {

  const oldValues = data?.old_values || {};
  const newValues = data?.new_values || {};

  // Merge keys from old and new values
  const keys = Array.from(
    new Set([
      ...Object.keys(oldValues),
      ...Object.keys(newValues),
    ])
  );

  // Format value for display
  const formatValue = (value: any) => {

    if (value === null || value === undefined) return "-";

    if (Array.isArray(value)) {
      return value.join(", ");
    }

    if (typeof value === "object") {
      return Object.values(value).join(", ");
    }

    return value.toString();
  };

  return (

    <div className="fixed inset-0 flex items-center justify-center bg-black/40 z-50">

      <div className="bg-white w-200 max-h-[80vh] overflow-auto rounded-md p-6">

        {/* Header */}
        <div className="flex justify-between items-center mb-4">

          <h2 className="text-lg font-semibold">
            Audit Changes
          </h2>

          <button
            onClick={handleClose}
            className="text-gray-500 hover:text-black text-lg"
          >
            <RxCross1 />
          </button>

        </div>

        {/* Table */}
        <table className="w-full text-sm border">

          <thead className="bg-gray-100">
            <tr>
              <th className="p-2 border text-left">Field</th>
              <th className="p-2 border text-left">Old Value</th>
              <th className="p-2 border text-left">New Value</th>
            </tr>
          </thead>

          <tbody>

            {keys.length > 0 ? (

              keys.map((key) => {

                const oldValue = oldValues?.[key];
                const newValue = newValues?.[key];

                return (

                  <tr key={key}>

                    <td className="p-2 border font-medium capitalize">
                      {key.replaceAll("_", " ")}
                    </td>

                    <td className="p-2 border text-red-500">
                      {formatValue(oldValue)}
                    </td>

                    <td className="p-2 border text-green-600">
                      {formatValue(newValue)}
                    </td>

                  </tr>

                );

              })

            ) : (

              <tr>
                <td colSpan={3} className="text-center p-4">
                  No changes found
                </td>
              </tr>

            )}

          </tbody>

        </table>

        {/* Buttons */}
        <div className="mt-4">

          <ModalButtons
            buttons={[
              {
                label: "Close",
                variant: "outline",
                onClick: handleClose,
              },
            ]}
          />

        </div>

      </div>

    </div>

  );

}