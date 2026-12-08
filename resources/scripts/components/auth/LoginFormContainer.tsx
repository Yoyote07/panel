import React, { forwardRef } from 'react';
import { Form } from 'formik';
import styled from 'styled-components/macro';
import { breakpoint } from '@/theme';
import FlashMessageRender from '@/components/FlashMessageRender';
import tw from 'twin.macro';
import { useStoreState } from '@/state/hooks';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSatelliteDish } from '@fortawesome/free-solid-svg-icons';

type Props = React.DetailedHTMLProps<React.FormHTMLAttributes<HTMLFormElement>, HTMLFormElement> & {
    title?: string;
};

const Container = styled.div`
    ${breakpoint('sm')`
        ${tw`w-4/5 mx-auto`}
    `};

    ${breakpoint('md')`
        ${tw`p-10`}
    `};

    ${breakpoint('lg')`
        ${tw`w-3/5`}
    `};

    ${breakpoint('xl')`
        ${tw`w-full`}
        max-width: 440px;
    `};
`;

export default forwardRef<HTMLFormElement, Props>(({ title, ...props }, ref) => {
    const name = useStoreState((state) => state.settings.data?.name);

    return (
        <Container>
            <div css={tw`flex flex-col items-center gap-3 mb-6`}>
                <span className={'sentinelle-logo'} style={{ width: 56, height: 56, fontSize: 22, borderRadius: 16 }}>
                    <FontAwesomeIcon icon={faSatelliteDish} />
                </span>
                <p css={tw`text-xl text-neutral-100 font-medium`}>{name}</p>
            </div>
            <FlashMessageRender css={tw`mb-2 px-1`} />
            <Form {...props} ref={ref}>
                <div className={'sentinelle-glass'} css={tw`w-full p-8 mx-1`}>
                    {title && <h2 css={tw`text-2xl text-neutral-100 font-medium mb-6`}>{title}</h2>}
                    {props.children}
                </div>
            </Form>
        </Container>
    );
});
