import InputField from "@/components/generic/form/InputField";
import { paymentInfoHeadings } from "./paymentInfo";
import { receiverTableHeaders } from "./receiver";
import { shipperTableHeaders } from "./shipper";
import { shipperInfoHeaders } from "./shipperInfo";

export const invoiceTableHeaders = [
  {
    name: "Select",
    db_field: "tracking_id",
    show: true,
    section: ["basic", "shipper", "receiver", "shipmentinfo", "paymentInfo"],
    order: 1,

  },
  {
    name: "Action",
    db_field: "tracking_id",
    show: true,
    section: ["basic", "shipper", "receiver", "shipmentinfo", "paymentinfo"],
    order: 2,
  },

  {
    name: "Label Status",
    db_field: "is_label_generated",
    show: true,
    section: ["basic", "shipper", "receiver", "shipmentinfo", "paymentinfo"],
    order: 3,
    filter: {
      key: "labelStatus",
      isFilter: true,
      filterNodeName: "select",
      options: [{ label: "Not Generated", value: "not_generated" }, { label: "Generated", value: "generated", }]
    },
  },
  {
    name: "Receive Info",
    db_field: "is_receiver_detail_filled",
    show: true,
    filter: {
      key: "recvInfo",
      isFilter: true,
      filterNodeName: "select",
      options: [{ label: "Filled", value: "filled", key: "recvInfo" }, { label: "Not Filled", value: "not_filled", key: "recvInfo" }]
    },
    section: ["basic", "shipper", "receiver", "shipmentinfo", "paymentinfo"],
    order: 3,
  },
  {
    name: "Country",
    db_field: "country",
    show: true,
    section: ["basic", "shipper", "receiver", "shipmentinfo", "paymentinfo"],
    order: 4,
    filter: {
      key: "country",
      isFilter: true,
      filterNodeName: "multi-select",
      options: []
    },
  },
  {
    name: "Service",
    db_field: "service",
    show: true,
    section: ["basic", "shipper", "receiver", "shipmentinfo", "paymentinfo"],
    order: 5,
      filter: {
        key: "service",
        isFilter: true,
        filterNodeName: "multi-select",
        options: []
      },
  },
  ...shipperTableHeaders,
  ...receiverTableHeaders,
  ...shipperInfoHeaders,
  ...paymentInfoHeadings
];

export const invoiceTableHeaders2 = [
  {
    name: "Select",
    db_field: "tracking_id",
    show: true,
    section: ["basic", "shipper", "receiver", "shipmentinfo", "paymentInfo"],
    order: 1,
  },
  ...shipperTableHeaders,
];