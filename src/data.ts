export interface Unit {
    room: string;
    name?: string;
    unitid: string;
    power: string;
    wifi: string;
    mode: string;
    temp: string;
    settemp: string;
    status: string;
    schedule1: number;
    capabilities?: Capabilities;
    state?: State;
}

export interface Building {
    buildingid: string;
    building: string;
    bschedule: string;
    units: Unit[];
}

export interface CountryInfo {
    country: string;
    companyname: string;
    supportphone: string;
    supporturl: string;
    addunitnote: string;
}

export interface Features {
    groupcontrol: number;
    zonerules: number;
    halfdegcontrol: number;
}

export interface Account {
    id: number;
    country: string;
    fullname: string;
    confirmcode: number;
    userunits: number;
    addbuilding: number;
    addunit: number;
    countryinfo: CountryInfo[];
    features: Features;
}

export interface Capabilities {
    id: string;
    modelid: string;
    modelname: string;
    unitname: string;
    unittype: string;
    fault: string;
    userunits: number;
    modeltype: number;
    multi: number;
    halfdeg: number;
    adaptortype: string;
    addons: string;
    localip: string;
    fanstage: number;
    hasairdir: number;
    hasswing: number;
    hasautomode: number;
    hascoolonly: number;
    hasautofan: number;
    hasdrymode: number;
    hasenergy: number;
    hasairauto: number;
    hasairdirh: number;
    max?: Map<string, Range>;
    time: string;
    error: string;
    zones: Zones[];
}

export interface Zones {
    zoneid: number;
    status: number;
    name: string;
    display: number;
}

export interface State {
    id: string;
    unitname: string;
    userunits: number;
    modeltype: number;
    fanstage: number;
    hasairdir: number;
    hasswing: number;
    hasauto: number;
    max?: Map<string, Range>;
    power: number;
    standby: number;
    setmode: number;
    automode: number;
    setfan: number;
    settemp: string;
    roomtemp: string;
    outdoortemp: string;
    airdir: number;
    airdirh: number;
    sendcount: number;
    fault: string;
    error: string;
    zones: Zones[];
}

export enum WorkMode {
    HEAT = 1,
    DRY = 2,
    COOL = 3,
    FAN = 7,
    AUTO = 8
}

/**
 * Vertical vane position, as returned in `State.airdir` and accepted by the
 * `AV<n>` Melview command.
 *
 * 0-5 run highest -> lowest; 7 is swing; 6 is not defined by the API.
 * Verified against a live unit: 0 = Auto, 5 = straight down, 7 = swing.
 *
 * `airdir` is 0 both for AUTO (powered on) and for "no position"
 * (powered off), so check `power` before interpreting it.
 */
export enum VanePosition {
    AUTO = 0,
    HIGHEST = 1,
    HIGH = 2,
    MIDDLE = 3,
    LOW = 4,
    DOWN = 5,
    SWING = 7,
}

export interface Range {
    min: number;
    max: number;
}

export interface CommandResponse {
    id: string;
    lc: string;
    power: number;
    standby: number;
    setmode: number;
    automode: number;
    setfan: number;
    settemp: string;
    roomtemp: string;
    outdoortemp: string;
    airdir: number;
    airdirh: number;
    sendcount: number;
    fault: string;
    error: string;
}
