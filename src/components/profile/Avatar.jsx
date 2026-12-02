import { useEffect, useState } from 'react';

/*
 * Avatar circle content (profile.js renderAvatar()): the picture when an
 * http(s) URL is set (removed again if it fails to load), otherwise the
 * initials. Before the account has loaded (`value` is null) it shows the
 * placeholder written in the original markup.
 */
export default function Avatar({ value, placeholderId }) {
  const [failed, setFailed] = useState(false);
  const url = value ? value.url : '';
  useEffect(() => setFailed(false), [url]);

  if (!value) return <span id={placeholderId}>V</span>;
  if (url && url.startsWith('http')) {
    return failed ? null : <img src={url} alt="User Avatar" className="user-avatar-img" onError={() => setFailed(true)} />;
  }
  return <span>{value.initials || 'V'}</span>;
}
