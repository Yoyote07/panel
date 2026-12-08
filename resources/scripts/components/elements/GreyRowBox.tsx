import styled from 'styled-components/macro';
import tw from 'twin.macro';

export default styled.div<{ $hoverable?: boolean }>`
    ${tw`flex no-underline text-neutral-200 items-center p-4 border transition-colors duration-150 overflow-hidden`};
    background-color: rgba(17, 24, 45, 0.55);
    border-color: rgba(255, 255, 255, 0.08);
    border-radius: 12px;
    backdrop-filter: blur(16px) saturate(140%);
    -webkit-backdrop-filter: blur(16px) saturate(140%);

    ${(props) => props.$hoverable !== false && '&:hover { border-color: rgba(143, 163, 217, 0.4); }'};

    & .icon {
        ${tw`rounded-full w-16 flex items-center justify-center bg-neutral-500 p-3`};
    }
`;
