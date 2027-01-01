'use client'

import { Image as ImageIcon, Maximize2, X } from 'lucide-react'
import { Dialog, Transition } from '@headlessui/react'
import { Fragment, useState } from 'react'
import Image from 'next/image'
import { ImageBoxProps } from "@core-types/docs/boxProps";

export const ImageExplanationBox = ({ src, imageAlt, explanation, title }: ImageBoxProps) => {
    const [isModalOpen, setIsModalOpen] = useState(false)
    // Pictures of the built-in lessons ship with the app, the others come from the assets server
    const source = src.startsWith('/lessons/') ? src : "https://assets.komplex.app" + src;

    return (
        <>
            <div className='grid grid-cols-1 lg:grid-cols-2 lg:gap-6 gap-2 my-6'>
                <div className="bg-indigo-50/80 dark:bg-indigo-900/40 border border-indigo-600 dark:border-indigo-500 p-6 rounded-3xl shadow-lg shadow-indigo-500/10 backdrop-blur-sm">
                    <div className="grid grid-cols-1 gap-6">
                        <div className="w-full relative group bg-white dark:bg-zinc-900 rounded-3xl">
                            <Image
                                src={source || '/image-error.png'}
                                alt={imageAlt}
                                width={800}
                                height={600}
                                className="rounded-3xl h-auto w-full object-contain paper"
                            />
                            <button
                                onClick={() => setIsModalOpen(true)}
                                className="absolute -top-2 -right-2 bg-black/50 dark:bg-zinc-900/50 hover:bg-black/70 dark:hover:bg-zinc-900/70 text-white p-2 rounded-full lg:opacity-0 lg:group-hover:opacity-100 transition-opacity duration-200"
                            >
                                <Maximize2 size={16} />
                            </button>
                        </div>
                    </div>
                    <div className="lg:hidden flex flex-col my-6 w-full">
                        <div className="flex items-center gap-3 mb-4">
                            <ImageIcon size={20} className='text-indigo-600' />
                            <h3 className="text-xl font-bold text-gray-900 dark:text-white">{title || "ការពន្យល់"}</h3>
                        </div>
                        {typeof explanation === 'string' ? (
                            <div className="text-gray-700 dark:text-zinc-300 leading-relaxed text-base">{explanation}</div>
                        ) : (
                            <div className="text-gray-700 dark:text-zinc-300 leading-relaxed text-base">
                                {explanation}
                            </div>
                        )}
                    </div>
                </div>
                <div className="hidden lg:flex bg-indigo-50/80 dark:bg-indigo-900/40 border border-indigo-600 dark:border-indigo-500 p-4 rounded-3xl shadow-lg shadow-indigo-500/10 backdrop-blur-sm">
                    <div className="grid grid-cols-1 gap-6">
                        <div className="w-full">
                            <div className="flex items-center gap-3 mb-4">
                                <ImageIcon size={20} className='text-indigo-600' />
                                <h3 className="text-xl font-bold text-gray-900 dark:text-white">{title || "ការពន្យល់"}</h3>
                            </div>
                            {typeof explanation === 'string' ? (
                                <div className="text-gray-700 dark:text-zinc-300 leading-relaxed text-base">{explanation}</div>
                            ) : (
                                <div className="text-gray-700 dark:text-zinc-300 leading-relaxed text-base">
                                    {explanation}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            {/* Fullscreen Modal */}
            <Transition appear show={isModalOpen} as={Fragment}>
                <Dialog as="div" className="relative z-[9999999]" onClose={setIsModalOpen}>
                    <Transition.Child
                        as={Fragment}
                        enter="ease-out duration-300"
                        enterFrom="opacity-0"
                        enterTo="opacity-100"
                        leave="ease-in duration-200"
                        leaveFrom="opacity-100"
                        leaveTo="opacity-0"
                    >
                        <div className="fixed inset-0 bg-black/80 dark:bg-zinc-900/80 backdrop-blur-sm" />
                    </Transition.Child>

                    <div className="fixed inset-0 overflow-y-auto">
                        <div className="flex min-h-full items-center justify-center p-4 text-center">
                            <Transition.Child
                                as={Fragment}
                                enter="ease-out duration-300"
                                enterFrom="opacity-0 scale-95"
                                enterTo="opacity-100 scale-100"
                                leave="ease-in duration-200"
                                leaveFrom="opacity-100 scale-100"
                                leaveTo="opacity-0 scale-95"
                            >
                                <Dialog.Panel className="relative w-full max-w-6xl transform overflow-hidden rounded-3xl bg-white dark:bg-zinc-900 text-left align-middle shadow-xl transition-all">
                                    <div className="relative">
                                        <button
                                            onClick={() => setIsModalOpen(false)}
                                            className="absolute top-4 right-4 z-10 bg-black/50 dark:bg-zinc-900/50 hover:bg-black/70 dark:hover:bg-zinc-900/70 text-white p-2 rounded-full transition-colors"
                                        >
                                            <X size={20} />
                                        </button>
                                        <Image
                                            src={source || '/image-error.png'}
                                            alt={imageAlt}
                                            width={1200}
                                            height={800}
                                            className="w-full h-auto max-h-[80vh] object-contain paper"
                                        />
                                    </div>
                                </Dialog.Panel>
                            </Transition.Child>
                        </div>
                    </div>
                </Dialog>
            </Transition>
        </>
    )
}