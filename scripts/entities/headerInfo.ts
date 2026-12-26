export class HeaderInfo {

    private header: string;

    constructor(public namespace: string | (any | undefined),
        public version: number | (any | undefined),
        public name: string | (any | undefined),
        public prefix: string | (any | undefined),
        public notImplemented: boolean) {
        this.header = '';
    }

    isValid(): boolean {
        if (!this.namespace || !this.version || !this.name) {
            return false
        }
        return true;
    }

    get getHeader(): string {
        return this.header;
    }
}
