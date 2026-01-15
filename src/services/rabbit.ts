// Need to use the React-specific entry point to import createApi
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import type { RabbitData } from '../components/apis'

// Define a service using a base URL and expected endpoints
export const rabbitApi = createApi({
    reducerPath: 'rabbitApi',
    baseQuery: fetchBaseQuery({ baseUrl: 'https://ssr-sandbox.mching.dev/api/' }),
    endpoints: (builder) => ({
        getRabbits: builder.query<RabbitData[], string>({
            query: () => 'getRabbits',
        }),
        getRabbitById: builder.query<RabbitData, string>({
            query: (rabbitId) => `getRabbitById/${rabbitId}`,
        }),
        updateRabbitNote: builder.mutation<{}, { notes: { id: string, note: string }[] }>({
            query: (notes) => ({
                url: 'updateRabbitNote',
                method: 'POST',
                body: notes,
                mode: 'no-cors',
            })
        })
    }),
})

// Export hooks for usage in functional components, which are
// auto-generated based on the defined endpoints
export const { useGetRabbitsQuery, useGetRabbitByIdQuery, useUpdateRabbitNoteMutation } = rabbitApi