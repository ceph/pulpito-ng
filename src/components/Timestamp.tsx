import { createContext, useContext } from "react";
import { formatDate } from "../lib/utils";

export const LocalTime = createContext(false);

export default function Timestamp({ value }: { value: string | null }) {
  const local = useContext(LocalTime);
  return <>{formatDate(value, local)}</>;
}
