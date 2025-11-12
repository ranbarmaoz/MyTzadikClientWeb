import { palette } from '../Hooks/themeSignal';

function ErrorPage() {

    return (
        <div style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            height: '100vh',
            background: palette.value.background,
            color: palette.value.error
        }}>
            <h1>Oops!</h1>
            <h2>Something went wrong.</h2>
            <p>Please try again later or contact support.</p>
        </div>
    );
}

export default ErrorPage;