import styled from 'styled-components/macro';

// Même largeur que la barre du haut Sentinelle
const ContentContainer = styled.div`
    width: calc(100% - 24px);
    max-width: 1700px;
    margin-left: auto;
    margin-right: auto;
`;
ContentContainer.displayName = 'ContentContainer';

export default ContentContainer;
