import React from 'react';

const VideoResult = ({ result, onReset }) => {
  if (!result) return null;

  return (
    <section className="panel result">
      <div className="panel__header">
        <h2>Generated video</h2>
        <p>Review the preview and download the high quality asset for your campaign.</p>
      </div>

      {result.thumbnail_url && (
        <img src={result.thumbnail_url} alt="Video thumbnail" className="result__thumbnail" />
      )}

      {result.video_url ? (
        <video className="result__video" controls src={result.video_url} />
      ) : (
        <div className="result__placeholder">
          <p>Video URL not available yet. Refresh the status from the Requests dashboard.</p>
        </div>
      )}

      <div className="result__actions">
        {result.video_url && (
          <a className="primary" href={result.video_url} download>
            Download video
          </a>
        )}
        <button type="button" className="ghost" onClick={onReset}>
          Create another tour
        </button>
      </div>
    </section>
  );
};

export default VideoResult;
