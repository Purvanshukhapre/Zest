import React from 'react';
import { motion } from 'framer-motion';

const Skeleton = ({ className }) => (
    <motion.div
        initial={{ opacity: 0.5 }}
        animate={{ opacity: [0.5, 0.8, 0.5] }}
        transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        className={`bg-gray-100 rounded-2xl ${className}`}
    />
);

export const EventCardSkeleton = () => (
    <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm">
        <Skeleton className="h-[220px] rounded-none" />
        <div className="p-5 space-y-4">
            <div className="flex gap-3">
                <Skeleton className="h-4 w-20 rounded-lg" />
                <Skeleton className="h-4 w-16 rounded-lg" />
            </div>
            <Skeleton className="h-6 w-3/4 rounded-lg" />
            <Skeleton className="h-4 w-full rounded-lg" />
            <div className="pt-3 border-t border-gray-100 flex justify-between">
                <Skeleton className="h-5 w-16 rounded-lg" />
                <Skeleton className="h-4 w-12 rounded-lg" />
            </div>
        </div>
    </div>
);

export const EventDetailsSkeleton = () => (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-8">
            <Skeleton className="h-[400px] w-full" />
            <div className="space-y-4">
                <Skeleton className="h-12 w-3/4" />
                <div className="flex gap-6">
                    <Skeleton className="h-5 w-32" />
                    <Skeleton className="h-5 w-32" />
                    <Skeleton className="h-5 w-32" />
                </div>
            </div>
            <Skeleton className="h-48 w-full" />
        </div>
        <div className="space-y-6">
            <Skeleton className="h-96 w-full" />
            <Skeleton className="h-24 w-full" />
        </div>
    </div>
);

export default Skeleton;
