export interface Driver {
    _id: string;
    firstname: string;
    lastname: string;
    mobile: string;
}

export interface DriverDocument {
    _id: string;

    documentType: string;

    fileName: string;

    fileUrl: string;

    verificationStatus:
    | "pending"
    | "approved"
    | "rejected";

    remarks?: string;

    createdAt: string;
}