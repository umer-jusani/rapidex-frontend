export const trackConstant = {
    track: {
        trackingId: {
            value: "",
            type: "text",
            db_field: "tracking_id",
            frontend_field: "tracking",
        },
        date: {
            value: "",
            type: "date",
            db_field: "date",
            frontend_field: "date",
        },
        repeat: {
            value: "No",
            type: "select",
            db_field: "repeat",
            frontend_field: "repeat",
            options: [
                "Yes",
                "No"
            ]
        },
        city: {
            value: {
                "code": "PK-KAR",
                "name": "Karachi"
            },
            type: "select",
            db_field: "city",
            frontend_field: "city",
            options: [
                { code: "PK-ISB", name: "Islamabad" },
                { code: "PK-KAR", name: "Karachi" },
                { code: "PK-LHE", name: "Lahore" },
                { code: "UAE-DXB", name: "Dubai" },
                { code: "UAE SHJ", name: "Sharjah" },
                { code: "OMN-MCT", name: "Muscat" },
                { code: "KSA-JDA", name: "Jeddah" },
                { code: "IRA-TEH", name: "Tehran" },
                { code: "UK-LHR", name: "London" },
                { code: "UK-GLA", name: "Glasgow" },
                { code: "TUR-IST", name: "Istanbul" },
                { code: "BAH-MNA", name: "Manama" },
                { code: "DEU-LEJ", name: "Leipzig" }, // Germany Leipzig
                { code: "THA-BKK", name: "Bangkok" }, // Thailand Bangkok
                { code: "AUS-SYD", name: "Sydney" }, // Australia Sydney
                { code: "AUS-MEL", name: "Melbourne" }, // Australia Melbourne
            ]
        },
        country: {
            value: {
                "id": 131,
                "name": "Pakistan",
                "country_code": "PK",
                "phone_code": "+92",
                "created_at": "2024-07-13T20:12:21.000000Z",
                "updated_at": "2024-07-13T20:12:21.000000Z"
            },
            type: "select",
            db_field: "country",
            frontend_field: "country",
            options: []
        },
        progress: {
            value: {
                "id": 1,
                "name": "Shipment information received",
                "created_at": "2024-08-06T16:20:04.000000Z",
                "updated_at": "2024-08-06T16:20:04.000000Z",
                "tracking_count": 379
            },
            type: "select",
            db_field: "progress",
            frontend_field: "progress",

        },
    },
};


export const trackDynamicConstant = {
    track: {
        steps:  {
            value: "",
            type: "select",
            db_field: "steps",
            options: [],
            frontend_field: "steps",
        },
        flightDate:  {
            value: "",
            type: "date",
            db_field: "flight_date",
            frontend_field: "flight_date",
        },
        flightNumber:  {
            value: "",
            type: "text",
            db_field: "flight_number",
            frontend_field: "steps",
        },
    },
};

export const trackDynamicDelayConstant = {
    track: {
        afterProgress:  {
            value: "",
            type: "select",
            db_field: "progress",
            options: [],
            frontend_field: "progress",
        },
        progress:  {
            value: "",
            type: "select",
            db_field: "progress",
            options: [],
            frontend_field: "steps",
        },
        delay:  {
            value: "",
            type: "text",
            db_field: "flight_date",
            frontend_field: "flight_date",
        },
        specificTracking:  {
            value: "",
            type: "select",
            options:["Yes", "No"],
            db_field: "specific_tracking",
            frontend_field: "specific_tracking",
        },
    },
};


export const trackDynamicEndTrackingConstant = {
    track: {
        endTracking:  {
            value: "",
            type: "date",
            db_field: "end_tracking",
            frontend_field: "end_tracking",
        },
    },
};
