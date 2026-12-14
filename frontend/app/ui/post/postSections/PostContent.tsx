export default function PostContent({ content, uploadedDateTime }: { content: string, uploadedDateTime: string }) {
    return (
        <div>
            <div className="text-indigo-100">
                <div className="justify-left block mb-8 ml-2 mr-2 mt-1 md:ml-15 h-fit p-5">
                    <p className="text-xl">{ content }</p>
                </div>
                <div className="flex text-gray-600 text-m mt-8 p-5 h-fit w-fit">
                    <p className="hover:underline cursor-pointer">{`${uploadedDateTime}`}</p>
                </div>
            </div>
            {/* BOTTOM BAR */}
            <div className="border-t border-gray-700 p-8"></div>
        </div>
    )
};