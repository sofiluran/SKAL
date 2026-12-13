import { useLocalSearchParams } from "expo-router";
import AreaPage from "@/components/AreaPage";

const AreaRoute = () => {
  const { area } = useLocalSearchParams<{area: string}>()

  return <AreaPage areaName={area} />
}

export default AreaRoute;