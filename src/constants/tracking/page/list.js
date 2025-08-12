export const uiStateConstants = {
    showAddModal: false,
    hshowDeleteModal: false,
    showAddDelayModal: false,
    showAddEndTrackingModal: false,
    showFilter: false,
    isUploadModal: false,
    showProgressDrawer: false,
    showLeftOffcanvas: false,
    showTrackingPreview: false,
};

export const loaderConstants = {
    progressLoader: true,
    tableLoader: true,
};

export const paginationConstants = {
    currentPage: 1,
    recordsPerPage: 10,
    sortColumn: "id",
    orderBy: "desc",
}

export const trackingListsConstant={
        data: [],
        links: [],
        progressList: [],
        countries: [],
        stepPath: [],
}

export const trackingConstant={
    progress: 1,
    selectedTrackingID: [],
    deleteId: null,
}

export const trackingFilterConstant={
    date: "",
    trackingId: "",
    shipperReference: "",
    receiverName: "",
    carrier: "",
    services: "",
    flightNo: "",
    forwarding: "",
    destination: "",
    path: "",
  }