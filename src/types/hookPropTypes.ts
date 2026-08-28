import {ChatResponse} from "@/api/schemas/chat";

export interface QueryProps {
    onSuccess?: (data: ChatResponse) => void;
    onError?: (error: Error) => void
}
