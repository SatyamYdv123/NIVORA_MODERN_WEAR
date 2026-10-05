const Title = ({ text1, text2 }) => {
    return (
        <div className="inline-flex items-center gap-3 mb-3">
            <p className="text-gray-400">
                {text1}
                <span className="text-gray-800 font-semibold">
                    {text2}
                </span>
            </p>

            <span className="w-8 sm:w-12 h-[1px] bg-black"></span>
        </div>
    );
};

export default Title;