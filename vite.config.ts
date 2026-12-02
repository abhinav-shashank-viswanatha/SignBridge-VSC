import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";
import basicSsl from "@vitejs/plugin-basic-ssl";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
server: {
host: true,
<<<<<<< HEAD
port: 8080,
=======
<<<<<<< HEAD
port: 5000,
=======
port: 8080,
>>>>>>> 727bf14170d488d0ae343329411bb1264258906a
>>>>>>> 05d1b620a0cd96170b6401794b3669796387a926
https: true,
hmr: {
overlay: false,
},
},
plugins: [
react(),
basicSsl(),
mode === "development" && componentTagger(),
].filter(Boolean),
resolve: {
alias: {
"@": path.resolve(__dirname, "./src"),
},
},
}));

