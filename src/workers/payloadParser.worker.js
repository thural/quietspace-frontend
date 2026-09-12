import { ChatEventSchema, MessageResponseSchema } from "@/api/schemas/chat";
import { NotificationEventSchema } from "@/api/schemas/notification";

const SCHEMA_MAP = {
    messageResponse: MessageResponseSchema,
    chatEvent: ChatEventSchema,
    notificationEvent: NotificationEventSchema,
};

self.onmessage = ({ data: { id, body, schemas } }) => {
    try {
        const parsed = JSON.parse(body);
        const results = {};

        for (const schemaName of schemas) {
            const schema = SCHEMA_MAP[schemaName];
            if (schema) {
                results[schemaName] = schema.safeParse(parsed);
            }
        }

        self.postMessage({ id, parsed, results });
    } catch (err) {
        self.postMessage({ id, error: err.message });
    }
};
