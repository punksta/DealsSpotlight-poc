import {QueryClient} from "@tanstack/query-core";
import React, {PropsWithChildren} from "react";
import {QueryClientProvider} from "@tanstack/react-query";

const queryClient = new QueryClient()

export const QueryProvider = React.memo(({children}: PropsWithChildren) => {
    return <QueryClientProvider client={queryClient}>
        {children}
    </QueryClientProvider>
})