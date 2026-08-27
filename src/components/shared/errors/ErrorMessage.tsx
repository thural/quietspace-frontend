import {Center} from "@mantine/core";
import {GenericWrapper} from "@/types/sharedComponentTypes.ts";
import Typography from "../Typography";

const ErrorMessage: React.FC<GenericWrapper> = ({ children }) => (
    <Center>
        <Typography>{children}</Typography>
    </Center>
)

export default ErrorMessage