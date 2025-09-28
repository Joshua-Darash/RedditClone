import { Slot, Stack } from "expo-router";

export default function RootLayout() {
    return (
        //Slot does not add preshared UI elements by itself. Slot is a placeholder for the child routes to be rendered.
        <Slot />
        //Stack adds a default header and preshared elements to each screen.
        // <Stack> 
        //     <Stack.Screen name="index" options={{ title: "Home Screen" }} />
        // </Stack> 
    );
}