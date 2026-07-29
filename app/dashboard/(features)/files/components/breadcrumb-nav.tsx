// import Link from "next/link";

// import {
//   Breadcrumb,
//   BreadcrumbItem,
//   BreadcrumbLink,
//   BreadcrumbList,
//   BreadcrumbSeparator,
// } from "@/components/ui/breadcrumb";

// type FolderPath = {
//   id: string;
//   name: string;
// };

// export default function BreadcrumbNav({ path = [] }: { path?: FolderPath[] }) {
//   return (
//     <Breadcrumb>
//       <BreadcrumbList>
//         {/* ROOT */}
//         <BreadcrumbItem>
//           <BreadcrumbLink asChild>
//             <Link href="/dashboard/files">My Drive</Link>
//           </BreadcrumbLink>
//         </BreadcrumbItem>

//         {/* PATH */}
//         {path.map((folder, index) => (
//           <span key={folder.id} className="flex items-center">
//             <BreadcrumbSeparator />

//             <BreadcrumbItem>
//               <BreadcrumbLink asChild>
//                 <Link href={`/dashboard/files/${folder.id}`}>
//                   {folder.name}
//                 </Link>
//               </BreadcrumbLink>
//             </BreadcrumbItem>
//           </span>
//         ))}
//       </BreadcrumbList>
//     </Breadcrumb>
//   );
// }

import Link from "next/link";

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

type FolderPath = {
  id: string;
  name: string;
};

export default function BreadcrumbNav({ path = [] }: { path?: FolderPath[] }) {
  return (
    <Breadcrumb className="text-sm">
      <BreadcrumbList className="flex-wrap gap-1">
        {/* ROOT */}
        <BreadcrumbItem>
          <BreadcrumbLink
            asChild
            className="
              text-muted-foreground
              hover:text-foreground
              hover:underline
              underline-offset-4
              transition-colors
              cursor-pointer
            "
          >
            <Link href="/dashboard/files">My Drive</Link>
          </BreadcrumbLink>
        </BreadcrumbItem>

        {/* PATH */}
        {path.map((folder, index) => {
          const isCurrent = index === path.length - 1;

          return (
            <span key={folder.id} className="flex items-center">
              <BreadcrumbSeparator className="mx-1" />

              <BreadcrumbItem>
                <BreadcrumbLink
                  asChild
                  className={
                    isCurrent
                      ? "font-semibold text-foreground cursor-default"
                      : `
                          text-muted-foreground
                          hover:text-foreground
                          hover:underline
                          underline-offset-4
                          transition-colors
                          cursor-pointer
                        `
                  }
                >
                  <Link href={`/dashboard/files/${folder.id}`}>
                    {folder.name}
                  </Link>
                </BreadcrumbLink>
              </BreadcrumbItem>
            </span>
          );
        })}
      </BreadcrumbList>
    </Breadcrumb>
  );
}
