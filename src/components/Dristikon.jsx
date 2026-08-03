import React, { useRef, useState } from 'react';
import html2canvas from 'html2canvas';

const Dristikon = () => {
    const contentRef = useRef(null);
    const [headline, setHeadline] = useState('headline');
    const [imageSrc, setImageSrc] = useState('');
    const [description, setDescription] = useState('here description');
    const [isExporting, setIsExporting] = useState(false);
    const [statusMessage, setStatusMessage] = useState('');

    const handleExport = async () => {
        if (!contentRef.current) {
            setStatusMessage('Preview content is not ready yet.');
            return;
        }

        setIsExporting(true);
        setStatusMessage('Preparing export...');

        try {
            const canvas = await html2canvas(contentRef.current, {
                backgroundColor: '#000000',
                scale: 2,
            });
            const link = document.createElement('a');
            link.download = 'exported-image.jpg';
            link.href = canvas.toDataURL('image/jpeg', 0.95);
            link.click();
            setStatusMessage('Export started successfully.');
        } catch (error) {
            console.error('Export failed:', error);
            setStatusMessage('Export failed. Please try again.');
        } finally {
            setIsExporting(false);
        }
    };

    const handleImageChange = (event) => {
        const file = event.target.files?.[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = (e) => {
            setImageSrc(e.target?.result || '');
        };
        reader.readAsDataURL(file);
    };

    return (
        <div>
            <div style={{ marginBottom: '20px', display: 'grid', gap: '10px', maxWidth: '1080px' }}>
                <label style={{ color: '#472f2f' }}>
                    Headline
                    <input
                        type="text"
                        value={headline}
                        onChange={(e) => setHeadline(e.target.value)}
                        style={{ width: '100%', padding: '8px', marginTop: '6px', fontSize: '16px' }}
                    />
                </label>
                <label style={{ color: '#333' }}>
                    Image file
                    <input
                        type="file"
                        accept="image/*"
                        onChange={handleImageChange}
                        style={{ width: '100%', padding: '8px', marginTop: '6px', fontSize: '16px' }}
                    />
                </label>
                <label style={{ color: '#333' }}>
                    Description
                    <textarea
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        style={{ width: '100%', minHeight: '100px', padding: '8px', marginTop: '6px', fontSize: '16px' }}
                    />
                </label>
            </div>

            <div ref={contentRef} style={{ width: '1080px', height: '1080px', background: 'black' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '15px' }}>
                    <h1 style={{
                        color: 'white',
                        margin: 0,
                        padding: 0,
                        fontFamily: 'Khand, sans-serif'
                    }}>
                        #Drishtikon-दृष्टिकोण
                    </h1>

                    <h2 style={{
                        color: 'white',
                        margin: 0,
                        padding: 0,
                        fontFamily: 'Khand, sans-serif',
                        marginTop: '15px'
                    }}>
                        <span style={{
                            background: 'white', padding: '5px', borderTopLeftRadius: '5px',
                            borderBottomLeftRadius: '5px',
                            color: "black",
                            fontWeight: 100,
                            margin: 0
                        }}>NEWS UPDATE</span>
                    </h2>
                </div>

                <div style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center'
                }}>
                    <h1 style={{
                        color: 'white',
                        fontFamily: 'Khand, sans-serif',
                        fontWeight: 600,
                        fontSize: '70px',
                        width: "80%"

                    }}>{headline}</h1>

                    <div style={{ width: '890px', height: '500px', border: '2px solid white', background: 'white', fontSize: '50px', borderRadius: '5px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        {imageSrc ? (
                            <img
                                src={imageSrc}
                                alt="Uploaded"
                                style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }}
                            />
                        ) : (
                            <span style={{ color: '#666' }}>Upload an image to preview it here</span>
                        )}
                    </div>
                    <br />

                    <div style={{ width: '100px', height: '5px', background: 'white' }} />
                    <br />

                    <div style={{
                        width: '850px',
                        minHeight: '300px',
                        display: 'flex',

                        justifyContent: 'center',
                        textAlign: 'justify',
                        margin: 0,
                        color: 'white',
                        fontFamily: 'Khand, sans-serif',
                        fontWeight: 300,
                        fontSize: '25px',
                        padding: '0 20px'
                    }}>
                        <p style={{ margin: 0 }}>
                            {description}
                        </p>
                    </div>
                </div>
            </div>

            <button
                onClick={handleExport}
                disabled={isExporting}
                style={{ marginTop: '20px', padding: '12px 20px', fontSize: '16px', cursor: isExporting ? 'wait' : 'pointer' }}
            >
                {isExporting ? 'Exporting...' : 'Export as JPG'}
            </button>
            {statusMessage ? (
                <p style={{ marginTop: '8px', color: '#444' }} role="status">
                    {statusMessage}
                </p>
            ) : null}
        </div>
    );
};

export default Dristikon;
