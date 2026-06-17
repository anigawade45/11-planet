import React from "react";
import ServiceDetailPageLayout from "../../../components/services/ServiceDetailPageLayout";
import { getServiceById } from "../../../data/servicesData";

export default function IoTProjects() {
  const service = getServiceById("iot-projects");
  return <ServiceDetailPageLayout service={service} />;
}
