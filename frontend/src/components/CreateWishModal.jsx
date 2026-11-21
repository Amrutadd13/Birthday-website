

import React, { useEffect, useRef, useState } from 'react';

import {

  X, Gift, Sparkles, UploadCloud, Lock, Flame, Check, Copy,

  ArrowRight, ArrowLeft, Video, ShieldCheck, Share2, Mic, AudioLines

} from 'lucide-react';

import confetti from 'canvas-confetti';

import { THEMES, THEME_CATEGORIES } from '../data/themesData';

// Theme IDs map to the matching image files in public/images/themes.
const THEME_IMAGES = {
  sakura: '/images/themes/sakura-bg.png',
  galaxy: '/images/themes/galaxy-bg.png',
  scrapbook: null,
  festive: null,
  luxury: null,
  neon: null,
  harrypotter: '/images/themes/harrypotter-bg.jpg',
  marvel: '/images/themes/marvel-bg.jpg',
  strangerthings: '/images/themes/strangerthings-bg.jpg',
  disney: '/images/themes/disney-bg.jpg',
  anime: '/images/themes/anime-bg.jpg',
  starwars: '/images/themes/starwars-bg.jpg'
};



export default function CreateWishModal({ isOpen, onClose, initialThemeId }) {

  const [step, setStep] = useState(1);

  const [recipientName, setRecipientName] = useState('');

  const [milestone, setMilestone] = useState('');

  const [greetingMessage, setGreetingMessage] = useState('');

  const [modalCategory, setModalCategory] = useState('general');

  const [selectedThemeId, setSelectedThemeId] = useState(initialThemeId || 'sakura');

  const [selectedFiles, setSelectedFiles] = useState([]);

  const [audioFile, setAudioFile] = useState(null);

  const [audioPreview, setAudioPreview] = useState('');

  const [isRecording, setIsRecording] = useState(false);

  const mediaRecorderRef = useRef(null);

  const recordingChunksRef = useRef([]);

  const [isCreating, setIsCreating] = useState(false);

  const [creationError, setCreationError] = useState('');

  const [pinCode, setPinCode] = useState('');

  const [expiryHours, setExpiryHours] = useState('7d');

  const [generatedLink, setGeneratedLink] = useState('');

  const [copied, setCopied] = useState(false);



  const selectedTheme = THEMES.find(t => t.id === selectedThemeId) || THEMES[0];

  const filteredThemes = THEMES.filter(t => t.category === modalCategory);



  const photos = selectedFiles.filter(item => item.file.type.startsWith('image/'));

  const videos = selectedFiles.filter(item => item.file.type.startsWith('video/'));

  const hasVideo = videos.length === 1;



  useEffect(() => {

    if (isOpen) {

      setSelectedThemeId(initialThemeId || 'sakura');

    }

  }, [isOpen, initialThemeId]);



  useEffect(() => {

    return () => {

      selectedFiles.forEach(item => URL.revokeObjectURL(item.preview));

    };

  }, [selectedFiles]);



  if (!isOpen) return null;



  const handleChooseFiles = (event) => {

    const incoming = Array.from(event.target.files || []);

    event.target.value = '';



    if (!incoming.length) return;



    const allowed = incoming.filter(file =>

      ['image/jpeg', 'image/png', 'image/webp', 'video/mp4', 'video/quicktime'].includes(file.type)

    );



    if (allowed.length !== incoming.length) {

      setCreationError('Choose JPG, PNG, WEBP, MP4 or MOV files only.');

      return;

    }



    const tooLarge = allowed.find(file => file.size > 50 * 1024 * 1024);



    if (tooLarge) {

      setCreationError(`${tooLarge.name} is larger than the 50 MB per-file limit.`);

      return;

    }



    const incomingVideos = allowed.filter(file => file.type.startsWith('video/'));

    const existingVideoCount = selectedFiles.filter(item => item.file.type.startsWith('video/')).length;



    if (incomingVideos.length + existingVideoCount > 1) {

      setCreationError('You can upload only one final video.');

      return;

    }



    setCreationError('');



    const newItems = allowed.map(file => ({

      id: `${file.name}-${file.lastModified}-${Math.random()}`,

      file,

      caption: '',

      preview: URL.createObjectURL(file)

    }));



    setSelectedFiles(current => [...current, ...newItems]);

  };



  const handleChooseAudio = (event) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;

    const allowedAudio = /\.(mp3|wav|m4a|ogg|webm|aac)$/i.test(file.name) ||
      ['audio/mpeg', 'audio/mp3', 'audio/wav', 'audio/x-wav', 'audio/mp4', 'audio/x-m4a', 'audio/ogg', 'audio/webm', 'audio/aac', 'audio/aacp'].includes(file.type);

    if (!allowedAudio) {
      setCreationError('Choose an MP3, WAV, M4A, OGG, WEBM or AAC voice note.');
      return;
    }

    if (file.size > 20 * 1024 * 1024) {
      setCreationError('Your voice note must be 20 MB or smaller.');
      return;
    }

    setCreationError('');
    setAudioFile(file);
    setAudioPreview(URL.createObjectURL(file));
  };

  const handleStartRecording = async () => {
    if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === 'undefined') {
      setCreationError('Audio recording is not supported in this browser. Please upload an audio file instead.');
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const preferredType = MediaRecorder.isTypeSupported('audio/webm;codecs=opus')
        ? 'audio/webm;codecs=opus'
        : (MediaRecorder.isTypeSupported('audio/mp4') ? 'audio/mp4' : '');
      const recorder = preferredType
        ? new MediaRecorder(stream, { mimeType: preferredType })
        : new MediaRecorder(stream);
      recordingChunksRef.current = [];
      recorder.ondataavailable = (event) => {
        if (event.data && event.data.size > 0) recordingChunksRef.current.push(event.data);
      };
      recorder.onstop = () => {
        const mimeType = recorder.mimeType || 'audio/webm';
        const extension = mimeType.includes('mp4') ? 'm4a' : 'webm';
        const blob = new Blob(recordingChunksRef.current, { type: mimeType });
        if (blob.size > 20 * 1024 * 1024) {
          setCreationError('Your recording is larger than 20 MB. Please record a shorter message.');
        } else if (blob.size > 0) {
          const recordedFile = new File([blob], `talesora-voice-note.${extension}`, { type: mimeType });
          setAudioFile(recordedFile);
          setAudioPreview(URL.createObjectURL(recordedFile));
          setCreationError('');
        }
        stream.getTracks().forEach(track => track.stop());
        setIsRecording(false);
      };
      mediaRecorderRef.current = recorder;
      recorder.start();
      setIsRecording(true);
      setCreationError('');
    } catch (error) {
      setCreationError('Microphone access was blocked. Allow microphone permission or upload an audio file.');
    }
  };

  const handleStopRecording = () => {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
      mediaRecorderRef.current.stop();
    }
  };

  const handleRemoveAudio = () => {
    if (audioPreview) URL.revokeObjectURL(audioPreview);
    setAudioFile(null);
    setAudioPreview('');
    setCreationError('');
  };

  const handleRemoveFile = (id) => {

    setSelectedFiles(current => {

      const removed = current.find(item => item.id === id);

      if (removed) URL.revokeObjectURL(removed.preview);

      return current.filter(item => item.id !== id);

    });



    setCreationError('');

  };



  const handleFinishCreation = async () => {

    if (!recipientName.trim()) {

      setCreationError('Please enter the recipient name.');

      return;

    }



    if (hasVideo && !/^\d{4}$/.test(pinCode)) {

      setCreationError('A video requires a valid 4-digit PIN.');

      return;

    }



    setIsCreating(true);

    setCreationError('');



    try {

      const formData = new FormData();



      formData.append('recipientName', recipientName.trim());

      formData.append('milestone', milestone);

      formData.append('themeId', selectedThemeId);

      formData.append('message', greetingMessage);

      formData.append('expiryOption', expiryHours);

      formData.append('allowDownload', 'false');



      if (hasVideo) {

        formData.append('pin', pinCode);

      }



      selectedFiles.forEach(item => {

        formData.append('files', item.file);

      });

      // Captions follow the same order as the selected photos.
      formData.append(
        'photoCaptions',
        JSON.stringify(photos.map(item => item.caption || ''))
      );

      // Send the optional voice note under the backend's expected multipart field.
      if (audioFile) formData.append('audio', audioFile, audioFile.name);



      const apiBase = (

        import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080'

      ).replace(/\/$/, '');



      const response = await fetch(`${apiBase}/api/wishes`, {

        method: 'POST',

        body: formData

      });



      const result = await response.json().catch(() => ({}));



      if (!response.ok) {

        throw new Error(result.error || `Could not create vault (HTTP ${response.status}).`);

      }



      if (!result.token) {

        throw new Error('The backend did not return a vault token.');

      }



      setGeneratedLink(

        `${window.location.origin}/wish/${encodeURIComponent(result.token)}`

      );



      setStep(5);



      confetti({

        particleCount: 90,

        spread: 75,

        origin: { y: 0.6 },

        colors: ['#f472b6', '#c084fc', '#fbcfe8', '#fcd34d', '#ffffff']

      });

    } catch (error) {

      setCreationError(

        error.message || 'Unable to create the vault. Check that the backend is running.'

      );

    } finally {

      setIsCreating(false);

    }

  };



  const handleCopyLink = async () => {

    try {

      await navigator.clipboard.writeText(generatedLink);

      setCopied(true);

      setTimeout(() => setCopied(false), 2200);

    } catch {

      setCreationError('Unable to copy automatically. Please copy the link manually.');

    }

  };



  const handleNext = () => {

    if (step === 1 && !recipientName.trim()) {

      setCreationError('Please enter the recipient name first.');

      return;

    }



    setCreationError('');

    setStep(current => current + 1);

  };



  return (

    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-[#443653]/35 backdrop-blur-md overflow-y-auto">

      <div className="relative w-full max-w-2xl rounded-3xl border border-[#E8D9F2] bg-white shadow-[0_24px_80px_rgba(68,54,83,0.22)] overflow-hidden my-6">



        {/* Header */}

        <div className="flex items-center justify-between border-b border-[#F0E7F5] p-5 bg-gradient-to-r from-[#FFF5FA] to-[#F7F1FF]">

          <div className="flex items-center gap-2.5">

            <div className="p-2 rounded-2xl bg-pink-100 text-pink-600">

              <Gift className="w-5 h-5" />

            </div>

            <div>

              <h3 className="text-lg font-serif font-bold text-[#443653]">

                Create Your Talesora

              </h3>

              <p className="text-[11px] text-[#8B7A98]">

                Step {step} of 5 — {

                  step === 1 ? 'Details' :

                  step === 2 ? 'Pick Theme' :

                  step === 3 ? 'Add Media' :

                  step === 4 ? 'Privacy & PIN' : 'Share!'

                }

              </p>

            </div>

          </div>



          <button

            onClick={onClose}

            className="p-1.5 rounded-xl text-[#8B7A98] hover:text-[#443653] hover:bg-[#F2EAF7]"

          >

            <X className="w-5 h-5" />

          </button>

        </div>



        {/* Modal body */}

        <div className="p-5 sm:p-6 space-y-5">



          {/* STEP 1 */}

          {step === 1 && (

            <div className="space-y-4">

              <div>

                <label className="block text-xs font-semibold text-[#655574] mb-1">

                  Who are you celebrating?

                </label>

                <input

                  type="text"

                  value={recipientName}

                  onChange={e => setRecipientName(e.target.value)}

                  placeholder="e.g. Maya, Ethan, Mom, Bestie"

                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#FBF8FE] border border-[#E8D9F2] text-[#443653] text-sm focus:border-pink-400 focus:outline-none"

                />

              </div>



              <div>

                <label className="block text-xs font-semibold text-[#655574] mb-1">

                  Occasion detail (optional)

                </label>

                <input

                  type="text"

                  value={milestone}

                  onChange={e => setMilestone(e.target.value)}

                  placeholder="e.g. 21st birthday, graduation, anniversary"

                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#FBF8FE] border border-[#E8D9F2] text-[#443653] text-sm focus:border-pink-400 focus:outline-none"

                />

              </div>



              <div>

                <label className="block text-xs font-semibold text-[#655574] mb-1">

                  Your Personal Message

                </label>

                <textarea

                  rows={3}

                  value={greetingMessage}

                  onChange={e => setGreetingMessage(e.target.value)}

                  placeholder="Write a sweet message that touches their heart..."

                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#FBF8FE] border border-[#E8D9F2] text-[#443653] text-sm focus:border-pink-400 focus:outline-none"

                />

              </div>

            </div>

          )}



          {/* STEP 2: IMAGE-BASED THEME SELECTION */}
          {step === 2 && (
            <div className="space-y-4">
              <div className="flex gap-2 p-1 rounded-xl bg-[#FCF9FE] border border-[#E9DDF3]">
                {THEME_CATEGORIES.map(cat => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setModalCategory(cat.id)}
                    className={`flex-1 py-2 px-2 text-xs font-semibold rounded-lg transition-all ${
                      modalCategory === cat.id
                        ? 'bg-gradient-to-r from-pink-500 to-purple-600 text-white shadow'
                        : 'text-[#8B7A98] hover:text-[#443653]'
                    }`}
                  >
                    {cat.name}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-[420px] overflow-y-auto pr-1">
                {filteredThemes.map(theme => {
                  const isSelected = selectedThemeId === theme.id;
                  const image = THEME_IMAGES[theme.id];

                  return (
                    <button
                      key={theme.id}
                      type="button"
                      onClick={() => setSelectedThemeId(theme.id)}
                      aria-pressed={isSelected}
                      className={`relative overflow-hidden rounded-2xl border-2 text-left transition-all duration-300 ${
                        isSelected
                          ? 'border-pink-400 ring-2 ring-pink-400/30 shadow-lg shadow-pink-500/20'
                          : 'border-[#E8D9F2] hover:border-pink-400/60'
                      }`}
                    >
                      <div className="relative h-36 sm:h-40 overflow-hidden bg-[#160626]">
                        {image ? (
                          <img
                            src={image}
                            alt={`${theme.name} theme preview`}
                            className="absolute inset-0 w-full h-full object-cover"
                            loading="eager"
                            onError={(event) => {
                              event.currentTarget.style.display = 'none';
                            }}
                          />
                        ) : (
                          <div
                            className="absolute inset-0"
                            style={{
                              background: `linear-gradient(135deg, ${theme.accentColor}99, #160626)`
                            }}
                          />
                        )}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-black/10" />

                        {isSelected && (
                          <div className="absolute top-2 right-2 w-7 h-7 rounded-full bg-pink-500 flex items-center justify-center shadow-lg">
                            <Check className="w-4 h-4 text-white" />
                          </div>
                        )}

                        <div className="absolute bottom-0 left-0 right-0 p-3">
                          <h4 className="text-sm font-bold text-white drop-shadow-lg">
                            {theme.name}
                          </h4>
                          <p className="text-[11px] text-white/85 mt-1 line-clamp-2">
                            {theme.tagline}
                          </p>
                        </div>
                      </div>

                      <div className="bg-white px-3 py-2 flex justify-between items-center gap-2">
                        <span className="text-[11px] text-[#655574] truncate">
                          {theme.badge}
                        </span>
                        <span className={`text-[11px] font-bold shrink-0 ${
                          isSelected ? 'text-pink-600' : 'text-[#A16BAF]'
                        }`}>
                          {isSelected ? 'Selected ✓' : 'Choose'}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>

              <p className="text-[11px] text-[#8B7A98] text-center">
                Your selected theme will also appear on the recipient's surprise page.
              </p>
            </div>
          )}

          {/* STEP 3: MEDIA */}

          {step === 3 && (

            <div className="space-y-4">

              <div className="p-3 rounded-xl bg-pink-500/10 border border-pink-500/20 flex items-center gap-2 text-xs text-pink-600">

                <ShieldCheck className="w-4 h-4 shrink-0 text-pink-400" />

                <span>

                  Photos can be viewed without a PIN. Your optional final video is protected by a PIN.

                </span>

              </div>



              <div className="border border-dashed border-[#E8D9F2] rounded-2xl p-4 text-center bg-[#FCF9FE] space-y-2">

                <UploadCloud className="w-7 h-7 mx-auto text-pink-400" />

                <p className="text-xs font-semibold text-[#443653]">

                  Add your favourite photos and an optional final video

                </p>

                <p className="text-[11px] text-[#8B7A98]">

                  JPG, PNG, WEBP, MP4 or MOV · up to 50 MB per file

                </p>

                <label className="inline-flex cursor-pointer items-center justify-center rounded-lg bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white font-bold text-xs px-4 py-2">

                  Upload from device

                  <input

                    type="file"

                    multiple

                    accept="image/jpeg,image/png,image/webp,video/mp4,video/quicktime"

                    onChange={handleChooseFiles}

                    className="hidden"

                  />

                </label>

              </div>



              <div className="rounded-2xl border border-[#E8D9F2] bg-[#FCF9FE] p-4 space-y-3">
                <div className="flex items-center gap-2 text-[#443653]">
                  <Mic className="w-5 h-5 text-pink-400" />
                  <span className="text-xs font-semibold">Add an optional voice note</span>
                  <span className="ml-auto text-[10px] text-[#8B7A98]">Not PIN-protected</span>
                </div>
                <p className="text-[11px] text-[#8B7A98]">
                  Record a message here or upload an existing voice note. The recipient can listen without a PIN.
                </p>
                {!audioFile ? (
                  <div className="flex flex-wrap items-center gap-2">
                    {!isRecording ? (
                      <button type="button" onClick={handleStartRecording} className="inline-flex items-center gap-2 rounded-lg border border-rose-400/40 bg-rose-500/10 px-3 py-2 text-xs font-semibold text-rose-700 hover:bg-rose-500/20">
                        <Mic className="h-4 w-4" /> Record voice note
                      </button>
                    ) : (
                      <button type="button" onClick={handleStopRecording} className="inline-flex items-center gap-2 rounded-lg border border-red-400/50 bg-red-500/20 px-3 py-2 text-xs font-semibold text-red-700">
                        <span className="h-2 w-2 animate-pulse rounded-full bg-red-400" /> Stop recording
                      </button>
                    )}
                  <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-pink-400/40 bg-pink-500/10 px-3 py-2 text-xs font-semibold text-pink-700 hover:bg-pink-500/20">
                    <AudioLines className="w-4 h-4" /> Upload voice note
                    <input
                      type="file"
                      accept=".mp3,.wav,.m4a,.ogg,.webm,.aac,audio/*"
                      onChange={handleChooseAudio}
                      className="hidden"
                    />
                  </label>
                  </div>
                ) : (
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2 text-xs text-[#655574]">
                      <span className="truncate">{audioFile.name}</span>
                      <button type="button" onClick={handleRemoveAudio} className="shrink-0 text-rose-600 hover:text-rose-700">Remove</button>
                    </div>
                    <audio controls src={audioPreview} className="w-full h-9" />
                    <p className="text-[10px] text-[#9A8AA6]">Maximum size: 20 MB</p>
                  </div>
                )}
              </div>

              <div className="text-xs text-[#655574]">

                {photos.length} photo(s) selected · {videos.length} final video selected

              </div>



              {creationError && (

                <p role="alert" className="text-xs text-rose-600 bg-rose-500/10 border border-rose-500/20 rounded-lg p-2">

                  {creationError}

                </p>

              )}



              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">

                {selectedFiles.map(item => (

                  <div
                    key={item.id}
                    className="relative rounded-xl border border-[#E8D9F2] bg-white p-2 space-y-2"
                  >
                    <div className="relative h-36 rounded-lg overflow-hidden bg-[#F7F0FB]">
                      {item.file.type.startsWith('image/') ? (
                        <img
                          src={item.preview}
                          alt={item.file.name}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex flex-col items-center justify-center text-xs text-pink-700">
                          <Video className="w-7 h-7 text-pink-400 mb-1" />
                          <span className="px-2 truncate max-w-full">{item.file.name}</span>
                        </div>
                      )}

                      <button
                        type="button"
                        aria-label={`Remove ${item.file.name}`}
                        onClick={() => handleRemoveFile(item.id)}
                        className="absolute top-2 right-2 bg-black/75 rounded-lg p-1.5 text-rose-600"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    {item.file.type.startsWith('image/') && (
                      <div>
                        <label className="block text-[11px] font-semibold text-[#655574] mb-1">
                          Caption for this photo
                        </label>
                        <textarea
                          rows={2}
                          maxLength={180}
                          value={item.caption || ''}
                          onChange={event => {
                            const caption = event.target.value;
                            setSelectedFiles(current => current.map(fileItem =>
                              fileItem.id === item.id
                                ? { ...fileItem, caption }
                                : fileItem
                            ));
                          }}
                          placeholder="e.g. Our first trip together..."
                          className="w-full resize-none rounded-lg bg-[#FBF8FE] border border-[#E8D9F2] px-2.5 py-2 text-xs text-[#443653] placeholder:text-[#8B7A98]/40 focus:outline-none focus:border-pink-400"
                        />
                        <p className="text-[10px] text-[#A99BB3] text-right">
                          {(item.caption || '').length}/180
                        </p>
                      </div>
                    )}

                    {item.file.type.startsWith('video/') && (
                      <p className="text-[11px] text-[#655574]">Final surprise video</p>
                    )}
                  </div>

                ))}

                {selectedFiles.length === 0 && (
                  <p className="text-[11px] text-[#8B7A98]">
                    No files selected yet. You can continue without uploading media.
                  </p>
                )}

              </div>

            </div>

          )}



          {/* STEP 4: PIN AND EXPIRY */}

          {step === 4 && (

            <div className="space-y-4">

              {creationError && (

                <p role="alert" className="text-xs text-rose-600 bg-rose-500/10 border border-rose-500/20 rounded-lg p-2">

                  {creationError}

                </p>

              )}



              {hasVideo ? (

                <div className="p-3.5 rounded-2xl bg-[#FBF8FE] border border-[#E8D9F2] space-y-3">

                  <div className="flex items-center gap-2">

                    <Lock className="w-4 h-4 text-pink-400" />

                    <span className="text-xs font-bold text-[#443653]">

                      Protect your final video

                    </span>

                  </div>

                  <p className="text-[11px] text-[#8B7A98]">

                    Your photos and personal message remain visible. The PIN protects only the final video.

                  </p>

                  <label className="block text-xs text-[#655574]">

                    Set your 4-digit PIN

                  </label>

                  <input

                    type="password"

                    inputMode="numeric"

                    maxLength={4}

                    value={pinCode}

                    onChange={e => setPinCode(e.target.value.replace(/\D/g, '').slice(0, 4))}

                    placeholder="••••"

                    className="w-full text-center tracking-[0.7em] font-mono font-bold text-pink-600 py-3 px-2 rounded-lg bg-[#F7F0FB] border border-[#E8D9F2] focus:outline-none"

                  />

                </div>

              ) : (

                <div className="p-4 rounded-2xl bg-[#FBF8FE] border border-[#E8D9F2]">

                  <Sparkles className="w-7 h-7 text-pink-400 mb-2" />

                  <p className="text-sm font-semibold text-[#443653]">

                    No video selected — no PIN needed!

                  </p>

                  <p className="text-xs text-[#8B7A98] mt-1">

                    Your photos and personal message will be ready to view directly.

                  </p>

                </div>

              )}



              <div className="p-3.5 rounded-2xl bg-[#FBF8FE] border border-[#E8D9F2] space-y-2">

                <div className="flex items-center justify-between">

                  <span className="text-xs font-bold text-[#443653] flex items-center gap-1">

                    <Flame className="w-3.5 h-3.5 text-rose-400" />

                    Memory expiry

                  </span>

                  <span className="text-[10px] text-[#8B7A98]">Vault expiry</span>

                </div>



                <div className="grid grid-cols-3 gap-2">

                  {[

                    { id: '24h', label: '24 Hours' },

                    { id: '7d', label: '7 Days' },

                    { id: '30d', label: '30 Days' }

                  ].map(item => (

                    <button

                      key={item.id}

                      type="button"

                      onClick={() => setExpiryHours(item.id)}

                      className={`py-1.5 text-xs font-semibold rounded-lg border transition-all ${

                        expiryHours === item.id

                          ? 'border-pink-400 bg-pink-500/15 text-pink-700'

                          : 'border-[#E9DDF3] bg-[#F7F0FB] text-[#8B7A98]'

                      }`}

                    >

                      {item.label}

                    </button>

                  ))}

                </div>

              </div>

            </div>

          )}



          {/* STEP 5: SHARE */}

          {step === 5 && (

            <div className="space-y-4 text-center py-2">

              <div className="mx-auto w-12 h-12 rounded-full bg-gradient-to-tr from-pink-500 to-purple-500 p-0.5 flex items-center justify-center">

                <div className="w-full h-full bg-white rounded-full flex items-center justify-center text-pink-600">

                  <Sparkles className="w-6 h-6" />

                </div>

              </div>



              <div>

                <h4 className="text-xl font-serif font-bold text-[#443653]">

                  Your Talesora Is Ready! 🎉

                </h4>

                <p className="text-xs text-[#786987] mt-1">

                  Themed as <strong className="text-pink-600">{selectedTheme.name}</strong> for {recipientName}.

                </p>

              </div>



              <div className="p-3 rounded-xl bg-[#FCF9FE] border border-[#E8D9F2] space-y-2">

                <div className="text-[11px] font-mono text-[#8B7A98] truncate text-left">

                  {generatedLink}

                </div>

                <button

                  onClick={handleCopyLink}

                  className="w-full py-2.5 px-3 rounded-lg bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white font-bold text-xs flex items-center justify-center gap-1.5"

                >

                  <Copy className="w-3.5 h-3.5" />

                  {copied ? 'Copied to Clipboard!' : 'Copy Talesora Link'}

                </button>

              </div>



              {hasVideo && (

                <div className="text-xs text-[#655574] bg-[#F7F0FB] p-2 rounded-lg border border-[#E9DDF3]">

                  Share this PIN separately: <strong className="text-pink-600 font-mono">{pinCode}</strong>

                </div>

              )}



              <a

                href={`https://api.whatsapp.com/send?text=${encodeURIComponent(

                  `Hey ${recipientName}! I created a special Talesora for you 💖 Open it here: ${generatedLink}${hasVideo ? ` (Video PIN: ${pinCode})` : ''}`

                )}`}

                target="\_blank"

                rel="noreferrer"

                className="w-full py-2.5 px-3 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center justify-center gap-1.5"

              >

                <Share2 className="w-3.5 h-3.5" />

                Share on WhatsApp

              </a>

            </div>

          )}

        </div>



        {/* Footer navigation */}

        <div className="flex items-center justify-between border-t border-[#F0E7F5] p-4 bg-[#FCF9FE]">

          {step > 1 && step < 5 ? (

            <button

              onClick={() => {

                setCreationError('');

                setStep(current => current - 1);

              }}

              className="px-3 py-1.5 rounded-lg border border-[#E8D9F2] hover:bg-purple-900/40 text-[#655574] text-xs flex items-center gap-1"

            >

              <ArrowLeft className="w-3.5 h-3.5" />

              Back

            </button>

          ) : <div />}



          {step < 4 && (

            <button

              onClick={handleNext}

              className="px-5 py-2 rounded-xl bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white font-bold text-xs flex items-center gap-1 shadow-md shadow-pink-500/25"

            >

              Next

              <ArrowRight className="w-3.5 h-3.5" />

            </button>

          )}



          {step === 4 && (

            <button

              onClick={handleFinishCreation}

              disabled={isCreating || (hasVideo && !/^\d{4}$/.test(pinCode))}

              className="px-5 py-2 rounded-xl bg-gradient-to-r from-pink-500 to-purple-600 text-[#443653] font-bold text-xs flex items-center gap-1 shadow-md shadow-pink-500/25 disabled:opacity-50"

            >

              <Sparkles className="w-3.5 h-3.5" />

              {isCreating ? 'Creating vault…' : 'Create Talesora & link'}

            </button>

          )}



          {step === 5 && (

            <button

              onClick={onClose}

              className="w-full py-2 rounded-lg bg-purple-950/60 hover:bg-purple-900/60 text-[#655574] text-xs"

            >

              Close

            </button>

          )}

        </div>

      </div>

    </div>

  );

}
