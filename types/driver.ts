export interface Driver {
    _id: string;
    firstname: string;
    lastname: string;
    mobile: string;
    email: string;

    vehicleId?: string;
    vehicleName?: string;
    vehicleNumber?: string;
    vehicleType?: string;
    seats?: number;

    active?: boolean;
}

export interface VehicleType {
    _id: string;
    name: string;
}