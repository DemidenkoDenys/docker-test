export class ReportUtils {
    static info(message: string, report?: any) {
        console.debug('\n');
        console.debug('\x1b[36m%s\x1b[0m', message);

        if (report) {
            console.debug(report);
        }
    }

    static error(message: string) {
        console.debug('\x1b[31m%s\x1b[0m', message);
        console.debug('\n');
    }
}
