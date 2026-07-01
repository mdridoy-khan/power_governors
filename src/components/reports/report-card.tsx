// import { use, useEffect, useState } from "react";
// import { Button } from "../ui/button";
// import { useParams, useSearchParams } from "react-router-dom";
// import useAuthAxios from "@/hooks/useAuthAxios";

// type ReportCardProps = {
//     title: string
//     imageUrl: string
//     handleViewReport: () => void
// }


// const ReportCard = ({
//     title,
//     imageUrl,
//     handleViewReport
// }: ReportCardProps) => {

//     const { module_name } = useParams();
//     const axios = useAuthAxios();

//     const [data, setData] = useState([]);

//     useEffect(() => {

//         if (!module_name) return;

//         axios
//             .get(`/audits/view?module_name=${module_name}`)
//             .then((res) => {
//                 console.log("API Data:", res.data);
//                 setData(res.data.data);
//             })
//             .catch((err) => {
//                 console.log("API Error:", err);
//             });

//     }, [module_name]);

//     console.log("State Data:", data);

//     return (
//         <div className=" bg-white rounded-xl overflow-hidden border transition-transform duration-300 hover:shadow-lg hover:-translate-y-1 flex flex-col">
//             {/* Image Container */}
//             <div className="relative h-64 w-full p-2 overflow-hidden">
//                 <img
//                     src={imageUrl}
//                     alt={title}
//                     className="w-full h-full object-cover rounded-xl "
//                 />
//             </div>

//             {/* Content Section */}
//             <div className="px-6 pt-2 pb-3 flex-1 flex flex-col">
//                 <div className="flex-1">
//                     <h2 className="text-2xl font-bold text-gray-900 mb-2">
//                         {title}
//                     </h2>

//                     {/* <p className="text-gray-600 leading-relaxed mb-3">
//                         {excerpt}
//                     </p> */}
//                 </div>

//                 {/* Action Button */}
//                 {/* <Link to="/speed-limiters" className="block"> */}
//                 <Button
//                     onClick={handleViewReport}
//                     className=" bg-transparent! border w-full border-primary! text-primary hover:bg-primary! hover:text-white duration-300">
//                     View Report
//                 </Button>
//                 {/* </Link> */}
//             </div>
//         </div>
//     );
// };

// export default ReportCard;