import { getSignedUserElseThrow } from "@/api/queries/useUserQueryCache";
import {saveProfileSettings as useSaveProfileSettings} from "@/services/data/useUserData";
import {useState} from "react";

const useProfileSettings = () => {
    const user = getSignedUserElseThrow();
    const saveSettings = useSaveProfileSettings(user.id);
    const [settings, setSetting] = useState(user.settings);

    const handleChange = (event) => {
        const target = event.target;
        const { name, value } = target;
        setSetting({ ...settings, [name]: value });
    };

    const handleSwitchChange = (event) => {
        const target = event.currentTarget;
        const { name, checked } = target;
        setSetting({ ...settings, [name]: checked });
    }

    const handleSubmit = () => saveSettings.mutate(settings);

    return {
        user,
        settings,
        isPending: saveSettings.isPending,
        handleChange,
        handleSubmit,
        handleSwitchChange
    }
}

export default useProfileSettings;
