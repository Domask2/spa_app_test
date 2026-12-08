// import { RouterProvider } from "@tanstack/react-router";
// import { router } from "./routes.tsx";
// import { Toaster } from "react-hot-toast";
// import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
// import { useMswStore } from "./store/mswStore.ts";
// import { AppSkeleton } from "./shared/ui/AppSkeleton.tsx";

export function App() {
	// const queryClient = new QueryClient({
	// 	defaultOptions: {
	// 		queries: {
	// 			staleTime: 1000 * 60 * 5,
	// 			refetchOnWindowFocus: false,
	// 		},
	// 	},
	// });

	// const isMswReady = useMswStore((state) => state.isReady);
	//
	// if (!isMswReady) {
	// 	return <AppSkeleton />;
	// }

	return (
		<div style={{ height: "100vh", display: "flex" , alignItems: "center", justifyContent: "center", backgroundColor:'lightgray' }}>
			<iframe
				// src="https://qa.testapp.soft-control.ru/app/"
				src="http://localhost:3000/app/"
				title="Soft Control App"
				style={{ width: '80%', height: '80%', border: 'none' }}
				// Рекомендуемые атрибуты безопасности
				sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
				allow="clipboard-write; fullscreen"
				loading="lazy"
			/>
		</div>

		// <QueryClientProvider client={queryClient}>
		// 	<RouterProvider router={router}/>
		// 	<Toaster position="bottom-right"/>
		// </QueryClientProvider>
	)
}
