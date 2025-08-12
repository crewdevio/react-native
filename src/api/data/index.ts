import { useQuery } from "@tanstack/react-query";
import data from "@assets/data.json";

export const dataTable = () =>
  useQuery({
    queryKey: ["json"],
    queryFn: async () => {
      return Promise.resolve(data);
    },
  });
