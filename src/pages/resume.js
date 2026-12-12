import React, { useState, useEffect } from 'react';
import { Link } from 'gatsby';
import { Helmet } from 'react-helmet';
import { CSSTransition, TransitionGroup } from 'react-transition-group';
import PropTypes from 'prop-types';
import styled from 'styled-components';
import { navDelay } from '@utils';
import { Layout } from '@components';
import { usePrefersReducedMotion } from '@hooks';

const StyledMainContainer = styled.main`
  ${({ theme }) => theme.mixins.flexCenter};
  flex-direction: column;
  text-align: center;
`;

const StyledTitle = styled.h1`
  color: var(--green);
  font-family: var(--font-mono);
  font-size: clamp(40px, 8vw, 72px);
  line-height: 1.1;
  margin-bottom: 20px;
`;

const StyledDescription = styled.p`
  max-width: 560px;
  color: var(--slate);
  font-size: var(--fz-lg);
  line-height: 1.6;
  margin: 0;
`;

const StyledHomeButton = styled(Link)`
  ${({ theme }) => theme.mixins.bigButton};
  margin-top: 40px;
`;

const ResumePage = ({ location }) => {
  const [isMounted, setIsMounted] = useState(false);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) {
      return;
    }

    const timeout = setTimeout(() => setIsMounted(true), navDelay);
    return () => clearTimeout(timeout);
  }, []);

  const content = (
    <StyledMainContainer className="fillHeight">
      <StyledTitle>Resume</StyledTitle>
      <StyledDescription>
        My updated resume is currently being finalized. Feel free to reach out directly via email at{' '}
        <a href="mailto:zaryabarqam@gmail.com">zaryabarqam@gmail.com</a> or connect with me on{' '}
        <a
          href="https://www.linkedin.com/in/arqam-zaryab-63876b2a5"
          target="_blank"
          rel="noreferrer">
          LinkedIn
        </a>{' '}
        and{' '}
        <a href="https://github.com/ArqamZaryab" target="_blank" rel="noreferrer">
          GitHub
        </a>
        .
      </StyledDescription>
      <StyledHomeButton to="/">Back to Portfolio</StyledHomeButton>
    </StyledMainContainer>
  );

  return (
    <Layout location={location}>
      <Helmet title="Resume" />

      {prefersReducedMotion ? (
        <>{content}</>
      ) : (
        <TransitionGroup component={null}>
          {isMounted && (
            <CSSTransition timeout={500} classNames="fadeup">
              {content}
            </CSSTransition>
          )}
        </TransitionGroup>
      )}
    </Layout>
  );
};

ResumePage.propTypes = {
  location: PropTypes.object.isRequired,
};

export default ResumePage;
