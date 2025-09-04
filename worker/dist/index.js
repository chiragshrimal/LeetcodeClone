import { createClient } from "redis";
const client = createClient();
async function main() {
    await client.connect();
    while (1) {
        const response = await client.brPop("submission", 0);
        // actually run the user code 
        await new Promise((resolve) => setInterval(resolve, 1000));
        // send it to the pub/sub
        console.log("queue response", response);
    }
}
main();
//# sourceMappingURL=index.js.map