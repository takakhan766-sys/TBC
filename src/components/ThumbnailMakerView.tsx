/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Sparkles, 
  Plus, 
  Trash2, 
  Download, 
  RefreshCw, 
  Type as TypeIcon, 
  Palette, 
  Settings, 
  ChevronRight, 
  BrainCircuit, 
  Image as ImageIcon,
  Check,
  Languages,
  TrendingUp,
  Sliders,
  Maximize2,
  FolderOpen,
  ArrowRight,
  Sparkle,
  History,
  Moon,
  Sun,
  Eye,
  Crop,
  Layers,
  Sparkles as GlowIcon,
  HelpCircle
} from 'lucide-react';
import { SavedProject } from '../types';

interface TextLayer {
  type: 'text';
  id: string;
  text: string;
  x: number;
  y: number;
  fontSize: number;
  color: string;
  fontFamily: string;
  align: 'left' | 'center' | 'right';
  fontWeight: string;
  strokeColor?: string;
  strokeWidth?: number;
  rotationAngle?: number;
}

interface ImageLayer {
  type: 'image';
  id: string;
  src: string; // base64 representation of cutout face/badge
  x: number;
  y: number;
  width: number;
  height: number;
  rotationAngle?: number;
  shadowColor?: string;
  shadowBlur?: number;
}

type ThumbnailLayer = TextLayer | ImageLayer;

interface ThumbnailMakerViewProps {
  onAddProject: (project: SavedProject) => void;
}

// Creative Thumbnail presets
const STYLES_PRESETS = [
  { id: 'viral', name: 'Viral YouTube', icon: '🔥', description: 'Impact text, high contrast focus, reaction elements and badges' },
  { id: 'gaming', name: 'Gaming', icon: '🎮', description: 'Saturated neon glow, sharp cyberpunk elements, intense action focus' },
  { id: 'documentary', name: 'Documentary', icon: '🎞️', description: 'Cinematic monochromatic grain, heavy editorial sans-serif fonts' },
  { id: 'educational', name: 'Educational', icon: '💡', description: 'Bold explanatory stickers, highlighted visual markers' },
  { id: 'tech', name: 'Tech / SaaS', icon: '💻', description: 'Glassmorphism dashboard screens, ultra-clean geometric layouts' },
  { id: 'kids', name: 'Kids Animation', icon: '🧸', description: 'Super bright bubbly colors, cartoony visual effects' },
  { id: 'business', name: 'Business / Finance', icon: '📈', description: 'Green/yellow accenting, high-status stats and trust credentials' },
  { id: 'cinematic', name: 'Cinematic', icon: '🎬', description: 'Dramatic movie framing, intense bokeh depth-of-field lights' },
];

export default function ThumbnailMakerView({ onAddProject }: ThumbnailMakerViewProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const referenceInputRef = useRef<HTMLInputElement | null>(null);
  const cutoutInputRef = useRef<HTMLInputElement | null>(null);
  const imageCacheRef = useRef<Record<string, HTMLImageElement>>({});

  // Core Prompt States
  const [prompt, setPrompt] = useState('');
  const [style, setStyle] = useState('viral');
  const [referenceImages, setReferenceImages] = useState<string[]>([]); // base64 list of uploads
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<'layers' | 'edit-chat' | 'lab' | 'smart-assistant'>('layers');

  // Thumbnail Engine State
  const [layers, setLayers] = useState<ThumbnailLayer[]>([
    { type: 'text', id: 'l1', text: 'VIRAL BOOSTER', x: 200, y: 220, fontSize: 64, color: '#facc15', fontFamily: 'Impact', align: 'left', fontWeight: '900', strokeColor: '#000000', strokeWidth: 8, rotationAngle: -4 },
    { type: 'text', id: 'l2', text: 'Double click to edit text layers', x: 200, y: 350, fontSize: 34, color: '#ffffff', fontFamily: 'Inter', align: 'left', fontWeight: '800', strokeColor: '#000000', strokeWidth: 5, rotationAngle: 2 }
  ]);
  const [selectedLayerId, setSelectedLayerId] = useState<string>('l1');
  const [bgImageUrl, setBgImageUrl] = useState<string>('https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1280&h=720&q=80');
  const [backgroundPrompt, setBackgroundPrompt] = useState('Abstract beautiful dark violet gradient scene with glowing bokeh dots');
  const [colorPalette, setColorPalette] = useState({ primary: '#facc15', secondary: '#ffffff', contrastAccents: ['#ef4444', '#10b981'] });
  const [canvasName, setCanvasName] = useState('My High CTR Design');
  
  // Image Custom Enhancement Filters
  const [enhancements, setEnhancements] = useState({
    brightness: 1.0,
    contrast: 1.1,
    saturation: 1.25,
    blur: 0,
    faceEnhancement: false
  });

  // Client Mockup Previews helper (YouTube visual test)
  const [mockupTheme, setMockupTheme] = useState<'dark' | 'light'>('dark');

  // AI Assistant Suggestions
  const [aiSuggestions, setAiSuggestions] = useState<{
    titles: string[];
    trendingPalette: string[];
    emojiHooks: string[];
    tips: string;
    score: number;
  }>({
    titles: ['This Changed Everything... 😳', 'Avoid THIS Crash Mistake!', 'How I Built This in 24 Hours! 🔥'],
    trendingPalette: ['#facc15', '#ffffff', '#ff4545'],
    emojiHooks: ['🔥', '😱', '🚨', '📈'],
    tips: 'Try placing the main subject face on the right third of the canvas, ensuring high brightness contrasts with the dark background gradient.',
    score: 84
  });

  // Chat Instructions prompter State
  const [chatInstruction, setChatInstruction] = useState('');
  const [editingWithChat, setEditingWithChat] = useState(false);

  // Subject cutout system
  const [cutoutImageBase64, setCutoutImageBase64] = useState<string | null>(null);
  const [processingCutout, setProcessingCutout] = useState(false);
  const [cutoutGlowColor, setCutoutGlowColor] = useState('#6366f1');
  const [cutoutGlowBlur, setCutoutGlowBlur] = useState(12);

  // Resolution and Format Download settings
  const [exportFormat, setExportFormat] = useState<'png' | 'jpeg' | 'webp'>('png');
  const [exportResolution, setExportResolution] = useState<'hd' | '4k'>('hd');

  // Local Storage Session State (Historical Vault)
  const [localHistory, setLocalHistory] = useState<{ id: string; name: string; previewUrl: string; layers: ThumbnailLayer[]; bgImageUrl: string; backgroundPrompt: string }[]>([]);

  // Trigger cache loader redraw hook
  const [redrawTrigger, setRedrawTrigger] = useState(0);

  // Fetch history items on mount
  useEffect(() => {
    const saved = localStorage.getItem('tbc_thumbnail_vault');
    if (saved) {
      try {
        setLocalHistory(JSON.parse(saved));
      } catch (err) {
        console.error('Failed to parse thumbnail history archives.', err);
      }
    }
  }, []);

  const saveToHistoryInBrowser = (nameStr: string, pngData: string, layerList: ThumbnailLayer[], bgImg: string, bgPrompt: string) => {
    const newItem = {
      id: `saved_t_${Date.now()}`,
      name: nameStr,
      previewUrl: pngData,
      layers: layerList,
      bgImageUrl: bgImg,
      backgroundPrompt: bgPrompt
    };
    const updated = [newItem, ...localHistory.slice(0, 9)];
    setLocalHistory(updated);
    localStorage.setItem('tbc_thumbnail_vault', JSON.stringify(updated));
  };

  // Caching mechanism to avoid blinking upon slide updates
  const queueCachedImage = (src: string): HTMLImageElement | null => {
    if (!src) return null;
    if (imageCacheRef.current[src]) {
      const img = imageCacheRef.current[src];
      if (img.complete) return img;
      return null;
    }
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      imageCacheRef.current[src] = img;
      setRedrawTrigger(prev => prev + 1);
    };
    img.src = src;
    imageCacheRef.current[src] = img;
    return null;
  };

  // Canvas drawing routine
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Clear Canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Save initial state for filters
    ctx.save();

    // 1. Render Enhanced Background (with sliders applied)
    ctx.filter = `brightness(${enhancements.brightness}) contrast(${enhancements.contrast}) saturate(${enhancements.saturation}) blur(${enhancements.blur}px)`;
    
    const bgImg = queueCachedImage(bgImageUrl);
    if (bgImg) {
      ctx.drawImage(bgImg, 0, 0, canvas.width, canvas.height);
    } else {
      // Mesh fallback gradient
      const grad = ctx.createRadialGradient(canvas.width / 2, canvas.height / 2, 50, canvas.width / 2, canvas.height / 2, canvas.width);
      grad.addColorStop(0, '#1e1b4b');
      grad.addColorStop(1, '#020617');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    }
    ctx.restore(); // Restore to drop filters for pristine layers

    // Subtle cinematic outer vignette layer 
    const vignette = ctx.createRadialGradient(canvas.width / 2, canvas.height / 2, canvas.width / 4, canvas.width / 2, canvas.height / 2, canvas.width / 1.1);
    vignette.addColorStop(0, 'rgba(0, 0, 0, 0)');
    vignette.addColorStop(1, 'rgba(0, 0, 0, 0.65)');
    ctx.fillStyle = vignette;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // 2. Render Layers (Image Layers first, then text Layers, so texts aren't covered)
    const sortedLayers = [...layers];

    sortedLayers.forEach((layer) => {
      ctx.save();

      // Implement angled rotations
      const angle = layer.rotationAngle || 0;
      
      if (layer.type === 'image') {
        const img = queueCachedImage(layer.src);
        if (img) {
          // Glow and Shadow effects
          if (layer.shadowColor && layer.shadowBlur) {
            ctx.shadowColor = layer.shadowColor;
            ctx.shadowBlur = layer.shadowBlur;
            ctx.shadowOffsetX = 0;
            ctx.shadowOffsetY = 0;
          }

          ctx.translate(layer.x + layer.width / 2, layer.y + layer.height / 2);
          ctx.rotate(angle * Math.PI / 180);
          ctx.drawImage(img, -layer.width / 2, -layer.height / 2, layer.width, layer.height);
        }
      } else if (layer.type === 'text') {
        ctx.font = `${layer.fontWeight} ${layer.fontSize}px "${layer.fontFamily || 'Anton'}", sans-serif`;
        ctx.fillStyle = layer.color;
        ctx.textAlign = layer.align as CanvasTextAlign;
        ctx.textBaseline = 'middle';

        ctx.translate(layer.x, layer.y);
        ctx.rotate(angle * Math.PI / 180);

        // Render outline strokes
        if (layer.strokeColor && layer.strokeWidth) {
          ctx.strokeStyle = layer.strokeColor;
          ctx.lineWidth = layer.strokeWidth;
          ctx.lineJoin = 'miter';
          ctx.miterLimit = 2;
          ctx.strokeText(layer.text, 0, 0);
        }

        // Fill source texts
        ctx.fillText(layer.text, 0, 0);

        // Selected bounding dash lines
        if (layer.id === selectedLayerId) {
          ctx.strokeStyle = '#6366f1';
          ctx.lineWidth = 1.5;
          ctx.shadowBlur = 0; // Disable shadow for helper guides
          const textMetrics = ctx.measureText(layer.text);
          const w = textMetrics.width;
          const h = layer.fontSize;
          
          ctx.setLineDash([6, 4]);
          ctx.beginPath();
          if (layer.align === 'center') {
            ctx.strokeRect(-w / 2 - 12, -h / 2 - 6, w + 24, h + 12);
          } else if (layer.align === 'right') {
            ctx.strokeRect(-w - 12, -h / 2 - 6, w + 24, h + 12);
          } else {
            ctx.strokeRect(-12, -h / 2 - 6, w + 24, h + 12);
          }
          ctx.stroke();
        }
      }

      ctx.restore();
    });
  }, [layers, selectedLayerId, bgImageUrl, enhancements, redrawTrigger, cutoutGlowColor, cutoutGlowBlur]);

  // Main generator trigger
  const handleGenerateThumbnail = async () => {
    if (!prompt) return;
    setLoading(true);
    try {
      // 1. Submit design composition inquiry
      const resDesign = await fetch('/api/ai/generate-thumbnail-composition', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt, style, referenceImages })
      });
      const designData = await resDesign.json();

      if (designData.success) {
        setBackgroundPrompt(designData.backgroundPrompt);
        setCanvasName(`CTR Booster - ${prompt.substring(0, 18)}`);

        // Update AI helper suggestions 
        setAiSuggestions({
          titles: [designData.primaryTitle, designData.secondaryTitle, `${designData.primaryTitle} vs ${designData.secondaryTitle}`].filter(Boolean),
          trendingPalette: [designData.colorPalette?.primary, designData.colorPalette?.secondary, ...(designData.colorPalette?.contrastAccents || [])].filter(Boolean),
          emojiHooks: ['🔥', '✨', '⚡', '💡', '🔥'],
          tips: designData.ctrSummary || 'Vividly contrasted text positioning provides optimal clarity.',
          score: designData.viralScore || 90
        });

        // 2. Submit background creation query
        const resBg = await fetch('/api/ai/generate-background-image', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ prompt: designData.backgroundPrompt, style })
        });
        const bgData = await resBg.json();

        // 3. Mount text layers
        const computedLayers: ThumbnailLayer[] = designData.textLayers.map((l: any, idx: number) => ({
          type: 'text',
          id: `ai_l_${idx}_${Date.now()}`,
          text: l.text,
          x: l.x,
          y: l.y,
          fontSize: l.fontSize,
          color: l.color,
          fontFamily: 'Impact',
          align: 'center',
          fontWeight: '900',
          strokeColor: l.strokeColor || '#000000',
          strokeWidth: l.strokeWidth || 7,
          rotationAngle: l.rotationAngle || 0
        }));

        setLayers(computedLayers);
        if (computedLayers.length > 0) {
          setSelectedLayerId(computedLayers[0].id);
        }

        if (bgData.success && bgData.image) {
          setBgImageUrl(bgData.image);
        } else {
          // If fallback Unsplash is needed
          const term = encodeURIComponent(`${prompt.replace(/\s+/g, ',')},backdrop`);
          setBgImageUrl(`https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1280&h=720&q=80`);
        }
      }
    } catch (err) {
      console.error('Thumbnail Generation process failed', err);
    } finally {
      setLoading(false);
    }
  };

  // Text chats editing instruction submit
  const handleEditWithChatInstruction = async () => {
    if (!chatInstruction) return;
    setEditingWithChat(true);
    try {
      const res = await fetch('/api/ai/edit-thumbnail-composition', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          layers,
          backgroundPrompt,
          colorPalette,
          instruction: chatInstruction,
          style
        })
      });
      const data = await res.json();
      if (data.success) {
        if (data.textLayers) {
          const formatted: ThumbnailLayer[] = data.textLayers.map((l: any, i: number) => {
            if (l.type === 'image') return l;
            return {
              type: 'text',
              id: l.id || `edit_l_${i}_${Date.now()}`,
              text: l.text,
              x: l.x,
              y: l.y,
              fontSize: l.fontSize,
              color: l.color,
              fontFamily: 'Impact',
              align: 'center',
              fontWeight: '900',
              strokeColor: l.strokeColor || '#000000',
              strokeWidth: l.strokeWidth || 7,
              rotationAngle: l.rotationAngle || 0
            };
          });
          setLayers(formatted);
          if (formatted.length > 0) {
            setSelectedLayerId(formatted[0].id);
          }
        }
        if (data.backgroundPrompt && data.backgroundPrompt !== backgroundPrompt) {
          setBackgroundPrompt(data.backgroundPrompt);
          // Auto fetch new matching backdrop
          const resBg = await fetch('/api/ai/generate-background-image', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ prompt: data.backgroundPrompt, style })
          });
          const bgData = await resBg.json();
          if (bgData.success && bgData.image) {
            setBgImageUrl(bgData.image);
          }
        }
        if (data.ctrSummary) {
          setAiSuggestions(prev => ({ ...prev, tips: data.ctrSummary }));
        }
        setChatInstruction('');
      }
    } catch (err) {
      console.error('Core instruction edit execution failed', err);
    } finally {
      setEditingWithChat(false);
    }
  };

  // Background Upload handler
  const handleBackgroundUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          setBgImageUrl(event.target.result as string);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  // Reference Upload handler (multi reference support)
  const handleReferenceUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) {
      Array.from(files).forEach((file: File) => {
        const reader = new FileReader();
        reader.onload = (event) => {
          if (event.target?.result) {
            setReferenceImages(prev => [...prev, event.target!.result as string]);
          }
        };
        reader.readAsDataURL(file);
      });
    }
  };

  // File transparent cutout backdrop remover processor
  const handleCutoutImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setProcessingCutout(true);
    const reader = new FileReader();
    reader.onload = async (entryUrl) => {
      const base64Raw = entryUrl.target?.result as string;
      try {
        const res = await fetch('/api/ai/remove-bg', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ imageBase64: base64Raw })
        });
        const d = await res.json();
        if (d.success && d.image) {
          setCutoutImageBase64(d.image);
          // Add cutout instantly as an image layer on the canvas!
          const newImgLayer: ThumbnailLayer = {
            type: 'image',
            id: `cutout_l_${Date.now()}`,
            src: d.image,
            x: 640,
            y: 200,
            width: 420,
            height: 480,
            rotationAngle: 0,
            shadowColor: cutoutGlowColor,
            shadowBlur: cutoutGlowBlur
          };
          setLayers(prev => [...prev, newImgLayer]);
          setSelectedLayerId(newImgLayer.id);
        }
      } catch (err) {
        console.error('Cutout processing error backends client', err);
      } finally {
        setProcessingCutout(false);
      }
    };
    reader.readAsDataURL(file);
  };

  // Add a generic Text Layer
  const handleAddTextLayer = () => {
    const newId = `custom_l_${Date.now()}`;
    const newL: ThumbnailLayer = {
      type: 'text',
      id: newId,
      text: 'New Impact Text',
      x: 640,
      y: 360,
      fontSize: 50,
      color: '#ffffff',
      fontFamily: 'Impact',
      align: 'center',
      fontWeight: '900',
      strokeColor: '#000000',
      strokeWidth: 6,
      rotationAngle: 0
    };
    setLayers([...layers, newL]);
    setSelectedLayerId(newId);
  };

  // Delete Layer
  const handleDeleteLayer = (id: string) => {
    if (layers.length <= 1) return;
    const rem = layers.filter(l => l.id !== id);
    setLayers(rem);
    setSelectedLayerId(rem[0].id);
  };

  // Layer modifier helper
  const updateActiveLayerProp = (key: string, val: any) => {
    setLayers(layers.map(l => l.id === selectedLayerId ? { ...l, [key]: val } : l));
  };

  // Preset Template loader
  const handleApplyDirectPalette = (colours: string[]) => {
    if (colours.length < 2) return;
    setLayers(layers.map((l, index) => {
      if (l.type === 'text') {
        return {
          ...l,
          color: index === 0 ? colours[0] : (colours[1] || '#ffffff')
        };
      }
      return l;
    }));
  };

  // One-Click YouTube CTR/Viral Optimization core values
  const handleOneClickCTROptimization = () => {
    // 1. Position text on left (standard thumbnail safe-zone)
    // 2. Saturation boost & Vignette enhancement
    // 3. Thick shadow outline on active layers
    // 4. Inject a viral emoji hook badge
    const optimized = layers.map((l, idx) => {
      if (l.type === 'text') {
        return {
          ...l,
          x: 400, // align far left
          fontSize: idx === 0 ? 76 : 40,
          color: idx === 0 ? '#facc15' : '#ffffff', // bright yellow high-impact color pairing
          strokeWidth: 8,
          strokeColor: '#000000',
          rotationAngle: idx === 0 ? -5 : 3
        } as TextLayer;
      }
      if (l.type === 'image') {
        return {
          ...l,
          x: 750, // position human cutouts on the right so they dont cover the titles
          shadowColor: '#ef4444',
          shadowBlur: 20
        } as ImageLayer;
      }
      return l;
    });

    setLayers(optimized);
    setEnhancements(prev => ({
      ...prev,
      saturation: 1.5,
      contrast: 1.3,
      brightness: 1.1
    }));

    // Inject dynamic red visual caution badge layer
    const badgeId = `badge_l_${Date.now()}`;
    const badgeLayer: ThumbnailLayer = {
      type: 'text',
      id: badgeId,
      text: '😳 MUST SEE!',
      x: 350,
      y: 540,
      fontSize: 32,
      color: '#ffdd00',
      fontFamily: 'Impact',
      align: 'center',
      fontWeight: '900',
      strokeColor: '#ef4444',
      strokeWidth: 6,
      rotationAngle: -3
    };
    setLayers(prev => [...prev, badgeLayer]);
    setSelectedLayerId(badgeId);
  };

  // HD / 4K rendering exporter download trigger
  const handleDownloadGraphics = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    // Convert or upscale canvas dynamically
    let targetCanvas = canvas;
    if (exportResolution === '4k') {
      // Create offscreen high fidelity upscaled canvas of 3840 x 2160 pixels
      const offscreen = document.createElement('canvas');
      offscreen.width = 3840;
      offscreen.height = 2160;
      const offCtx = offscreen.getContext('2d');
      if (offCtx) {
        // Redraw at 4K resolution
        offCtx.save();
        offCtx.filter = `brightness(${enhancements.brightness}) contrast(${enhancements.contrast}) saturate(${enhancements.saturation}) blur(${enhancements.blur * 3}px)`;
        
        const bImg = queueCachedImage(bgImageUrl);
        if (bImg) {
          offCtx.drawImage(bImg, 0, 0, 3840, 2160);
        } else {
          offCtx.fillStyle = '#1e1b4b';
          offCtx.fillRect(0, 0, 3840, 2160);
        }
        offCtx.restore();

        // Overlay vignette on 4K scale
        const vig = offCtx.createRadialGradient(1920, 1080, 960, 1920, 1080, 2500);
        vig.addColorStop(0, 'rgba(0, 0, 0, 0)');
        vig.addColorStop(1, 'rgba(0, 0, 0, 0.7)');
        offCtx.fillStyle = vig;
        offCtx.fillRect(0, 0, 3840, 2160);

        // Layers redraw
        layers.forEach((layer) => {
          offCtx.save();
          // Scale coordinates by 3
          const scale = 3;
          const rx = layer.x * scale;
          const ry = layer.y * scale;
          const rot = layer.rotationAngle || 0;

          if (layer.type === 'image') {
            const img = queueCachedImage(layer.src);
            if (img) {
              if (layer.shadowColor && layer.shadowBlur) {
                offCtx.shadowColor = layer.shadowColor;
                offCtx.shadowBlur = layer.shadowBlur * scale;
              }
              const rw = layer.width * scale;
              const rh = layer.height * scale;
              offCtx.translate(rx + rw / 2, ry + rh / 2);
              offCtx.rotate(rot * Math.PI / 180);
              offCtx.drawImage(img, -rw / 2, -rh / 2, rw, rh);
            }
          } else {
            offCtx.font = `${layer.fontWeight} ${layer.fontSize * scale}px "${layer.fontFamily || 'Impact'}", sans-serif`;
            offCtx.fillStyle = layer.color;
            offCtx.textAlign = layer.align as CanvasTextAlign;
            offCtx.textBaseline = 'middle';
            offCtx.translate(rx, ry);
            offCtx.rotate(rot * Math.PI / 180);

            if (layer.strokeColor && layer.strokeWidth) {
              offCtx.strokeStyle = layer.strokeColor;
              offCtx.lineWidth = layer.strokeWidth * scale;
              offCtx.strokeText(layer.text, 0, 0);
            }
            offCtx.fillText(layer.text, 0, 0);
          }
          offCtx.restore();
        });

        targetCanvas = offscreen;
      }
    }

    const mime = `image/${exportFormat === 'webp' ? 'webp' : exportFormat === 'jpeg' ? 'jpeg' : 'png'}`;
    const expUrl = targetCanvas.toDataURL(mime);

    // Save project node to profile dashboard list
    const finalProj: SavedProject = {
      id: `saved_t_${Date.now()}`,
      name: canvasName,
      type: 'thumbnail',
      createdAt: new Date().toLocaleDateString(),
      previewUrl: expUrl,
      assetDetails: layers.map(l => l.type === 'text' ? l.text : '[Cutout]').join(' | ')
    };
    onAddProject(finalProj);

    // Persist into Local History State too
    saveToHistoryInBrowser(canvasName, expUrl, layers, bgImageUrl, backgroundPrompt);

    // Trigger download direct browser save anchor
    const link = document.createElement('a');
    link.download = `${canvasName.toLowerCase().replace(/\s+/g, '_')}_thumbnail.${exportFormat}`;
    link.href = expUrl;
    link.click();
  };

  const handleReloadFromHistory = (item: typeof localHistory[0]) => {
    setCanvasName(item.name);
    setLayers(item.layers);
    setBgImageUrl(item.bgImageUrl);
    setBackgroundPrompt(item.backgroundPrompt);
    if (item.layers.length > 0) {
      setSelectedLayerId(item.layers[0].id);
    }
  };

  const activeLayer = layers.find(l => l.id === selectedLayerId) || layers[0];

  return (
    <div className="max-w-7xl mx-auto px-6 py-24 text-white">
      {/* Top Banner section */}
      <div className="mb-12 text-center max-w-3xl mx-auto">
        <span className="px-3 py-1 bg-indigo-500/10 border border-indigo-500/20 rounded-full text-indigo-400 text-xs font-mono font-bold tracking-wider uppercase">
          ⚡ 100% Free Creator Studio
        </span>
        <h1 className="text-4xl sm:text-5xl font-black mt-3 tracking-tight flex items-center justify-center gap-3">
          <Sparkles className="w-10 h-10 text-yellow-400 animate-pulse" />
          <span>AI Thumbnail Maker & Layer Studio</span>
        </h1>
        <p className="text-slate-400 text-base mt-3 leading-relaxed">
          Generate, layer, and optimize professional, hyper-viral YouTube thumbnails from a single text prompt. Supports image references, automatic subject mask cutting, and custom text instruction refinement.
        </p>
      </div>

      {/* Primary Centered Prompt Deck */}
      <div className="mb-14 p-8 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-2xl shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 p-4 opacity-5">
          <BrainCircuit className="w-48 h-48 text-indigo-500" />
        </div>

        <div className="relative z-10 space-y-6">
          <div className="flex flex-col gap-2">
            <label className="text-xs font-mono font-bold text-slate-300 uppercase tracking-widest flex items-center gap-1.5">
              <Sparkle className="w-4 h-4 text-indigo-400 animate-spin" />
              <span>Describe the visual theme or topic of your thumbnail</span>
            </label>
            <div className="relative">
              <textarea
                id="ai-thumbnail-main-prompt"
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="e.g. A developer gasping in fear pointing at a massive giant red warning screen on a sleek MacBook, dark tech office setting, neon cyan background..."
                rows={3}
                className="w-full bg-black/45 border border-white/10 focus:border-indigo-500 rounded-2xl px-5 py-4 text-sm text-slate-200 placeholder-slate-500 outline-none transition-all resize-none font-sans leading-relaxed focus:ring-1 focus:ring-indigo-500"
              />
            </div>
          </div>

          {/* Presets and Category selectors Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {STYLES_PRESETS.map((p) => (
              <button
                key={p.id}
                id={`style-preset-${p.id}`}
                onClick={() => setStyle(p.id)}
                className={`p-3.5 rounded-xl border text-left cursor-pointer transition-all flex flex-col justify-start relative group ${style === p.id ? 'bg-indigo-600 border-indigo-400 shadow-lg shadow-indigo-600/10' : 'bg-black/25 border-white/5 hover:border-white/15'}`}
              >
                <div className="flex items-center gap-2">
                  <span className="text-lg">{p.icon}</span>
                  <span className={`text-xs font-extrabold ${style === p.id ? 'text-white' : 'text-slate-200 group-hover:text-white'}`}>{p.name}</span>
                </div>
                <span className="text-[10px] text-slate-400 mt-1 lines-clamp-1">{p.description}</span>
                {style === p.id && (
                  <span className="absolute bottom-2 right-2 bg-white/20 p-0.5 rounded-full">
                    <Check className="w-3 h-3 text-white" />
                  </span>
                )}
              </button>
            ))}
          </div>

          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 pt-5 border-t border-white/5">
            {/* Reference Upload interface */}
            <div className="space-y-2">
              <span className="text-xs font-mono text-slate-400 flex items-center gap-1.5 font-bold uppercase tracking-wide">
                <Crop className="w-4 h-4 text-emerald-400" />
                <span>Emulate Style (Reference Images)</span>
              </span>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => referenceInputRef.current?.click()}
                  className="px-4 py-2 bg-white/10 hover:bg-white/15 border border-white/10 hover:border-white/20 text-slate-300 hover:text-white rounded-xl text-xs font-mono font-bold flex items-center gap-2 cursor-pointer transition-all"
                >
                  <Plus className="w-4 h-4" />
                  <span>Choose References</span>
                </button>
                <input
                  ref={referenceInputRef}
                  type="file"
                  multiple
                  accept="image/*"
                  onChange={handleReferenceUpload}
                  className="hidden"
                />
                
                {/* Reference Thumbnail List Preview */}
                <div className="flex gap-2">
                  {referenceImages.map((img, i) => (
                    <div key={i} className="relative w-8 h-8 rounded-lg overflow-hidden border border-white/20 group">
                      <img src={img} className="w-full h-full object-cover" />
                      <button
                        onClick={() => setReferenceImages(prev => prev.filter((_, idx) => idx !== i))}
                        className="absolute inset-0 bg-rose-600/80 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity"
                      >
                        <Trash2 className="w-3 h-3 text-white" />
                      </button>
                    </div>
                  ))}
                  {referenceImages.length > 0 && (
                    <button
                      onClick={() => setReferenceImages([])}
                      className="text-[10px] text-rose-400 font-mono hover:underline"
                    >
                      Clear All
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Launch core generator button */}
            <button
              id="ai-btn-launch-gen"
              disabled={loading || !prompt}
              onClick={handleGenerateThumbnail}
              className="px-8 py-4 w-full lg:w-auto bg-gradient-to-r from-indigo-500 via-purple-600 to-pink-600 hover:opacity-90 disabled:opacity-30 disabled:pointer-events-none text-white text-sm font-black rounded-2xl flex items-center justify-center gap-3 shadow-xl shadow-purple-600/20 select-none cursor-pointer transition-all"
            >
              {loading ? (
                <>
                  <RefreshCw className="w-5 h-5 animate-spin" />
                  <span>AI is Composing Designs & Generating Image Textures...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-5 h-5 text-yellow-300 animate-pulse" />
                  <span>GENERATE VIRAL THUMBNAIL DESIGNS</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Editor & Studio Control Grid Panel */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-start">
        {/* Left column: Canvas Board preview and mockups */}
        <div className="xl:col-span-8 space-y-6">
          <div className="p-6 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-xl shadow-2xl relative">
            <div className="flex justify-between items-center mb-4">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 bg-green-500 rounded-full animate-pulse" />
                <span className="text-xs font-mono font-bold text-slate-300 uppercase tracking-widest">Active Studio Workspace</span>
              </div>
              <div className="flex items-center gap-3">
                <input
                  type="text"
                  value={canvasName}
                  onChange={(e) => setCanvasName(e.target.value)}
                  className="bg-black/35 px-3 py-1.5 border border-white/10 rounded-xl text-xs text-slate-200 focus:outline-none focus:border-indigo-500"
                />
              </div>
            </div>

            {/* The standard aspect ratio 16:9 canvas box */}
            <div className="relative w-full aspect-video rounded-2xl overflow-hidden bg-black/40 border border-white/10 shadow-2xl flex items-center justify-center">
              <canvas
                ref={canvasRef}
                width={1280}
                height={720}
                className="w-full h-full max-w-full max-h-full object-contain cursor-crosshair"
              />
            </div>

            {/* Downstream settings for HD / 4K multi format export */}
            <div className="mt-6 flex flex-col md:flex-row justify-between items-stretch md:items-center gap-4 pt-5 border-t border-white/5">
              <div className="flex flex-wrap items-center gap-4 text-xs font-mono">
                <div className="flex items-center gap-1.5">
                  <span className="text-slate-500">FORMAT:</span>
                  <div className="flex border border-white/10 rounded-lg overflow-hidden bg-black/20">
                    {['png', 'jpeg', 'webp'].map((fmt) => (
                      <button
                        key={fmt}
                        onClick={() => setExportFormat(fmt as any)}
                        className={`px-3 py-1 text-[11px] uppercase cursor-pointer ${exportFormat === fmt ? 'bg-indigo-600 text-white font-bold' : 'text-slate-400 hover:text-white'}`}
                      >
                        {fmt}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex items-center gap-1.5">
                  <span className="text-slate-500">RESOLUTION:</span>
                  <div className="flex border border-white/10 rounded-lg overflow-hidden bg-black/20">
                    <button
                      onClick={() => setExportResolution('hd')}
                      className={`px-3 py-1 text-[11px] uppercase cursor-pointer ${exportResolution === 'hd' ? 'bg-indigo-600 text-white font-bold' : 'text-slate-400 hover:text-white'}`}
                    >
                      HD 720p
                    </button>
                    <button
                      onClick={() => setExportResolution('4k')}
                      className={`px-3 py-1 text-[11px] uppercase cursor-pointer ${exportResolution === '4k' ? 'bg-indigo-650 text-emerald-400 font-bold' : 'text-slate-400 hover:text-white'}`}
                    >
                      4K UHD 🚀
                    </button>
                  </div>
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  id="optimise-btn"
                  onClick={handleOneClickCTROptimization}
                  className="px-5 py-2.5 bg-yellow-500 hover:bg-yellow-450 border border-yellow-600 text-slate-950 font-black text-xs rounded-xl flex items-center justify-center gap-1.5 transition-all cursor-pointer"
                  title="Align layers to best layout and enhance saturation inside one click"
                >
                  <TrendingUp className="w-4 h-4" />
                  <span>1-Click CTR Boost</span>
                </button>

                <button
                  id="final-download-btn"
                  onClick={handleDownloadGraphics}
                  className="px-6 py-2.5 bg-gradient-to-r from-emerald-600 to-indigo-600 hover:opacity-90 text-white font-black text-xs rounded-xl flex items-center justify-center gap-2 shadow-lg cursor-pointer transition-all"
                >
                  <Download className="w-4 h-4" />
                  <span>Download Graphics</span>
                </button>
              </div>
            </div>
          </div>

          {/* Interactive Workspace feed mockup previews (Light / Dark feed test) */}
          <div className="p-6 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-xl shadow-2xl space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-xs font-mono font-bold text-slate-300 uppercase tracking-widest flex items-center gap-2">
                <Eye className="w-4 h-4 text-pink-400" />
                <span>Creator Feed Mockup Sandbox</span>
              </span>
              <div className="flex border border-white/10 rounded-lg overflow-hidden text-xs font-mono bg-black/40">
                <button
                  onClick={() => setMockupTheme('dark')}
                  className={`px-3 py-1 cursor-pointer flex items-center gap-1 ${mockupTheme === 'dark' ? 'bg-slate-800 text-white' : 'text-slate-400 hover:text-slate-200'}`}
                >
                  <Moon className="w-3.5 h-3.5" />
                  <span>Dark Feed</span>
                </button>
                <button
                  onClick={() => setMockupTheme('light')}
                  className={`px-3 py-1 cursor-pointer flex items-center gap-1 ${mockupTheme === 'light' ? 'bg-slate-200 text-slate-950 font-bold' : 'text-slate-400 hover:text-slate-200'}`}
                >
                  <Sun className="w-3.5 h-3.5" />
                  <span>Light Feed</span>
                </button>
              </div>
            </div>
            
            {/* Visual mock card simulation */}
            <div className={`p-8 rounded-2xl border transition-colors ${mockupTheme === 'dark' ? 'bg-[#0f0f0f] border-zinc-800/60' : 'bg-[#f9f9f9] border-zinc-200'}`}>
              <p className={`text-[11px] font-mono mb-4 text-center ${mockupTheme === 'dark' ? 'text-zinc-500' : 'text-zinc-400'}`}>
                See how your thumbnail details contrast inside YouTube recommendation feeds
              </p>
              
              <div className="max-w-md mx-auto rounded-xl overflow-hidden shadow-lg border border-transparent hover:border-indigo-500 transition-all">
                {/* Simulated frame preview image */}
                <div className="relative aspect-video rounded-t-xl overflow-hidden bg-black">
                  <canvas
                    width={1280}
                    height={720}
                    className="w-full h-full object-contain"
                    ref={(canvasCopy) => {
                      if (!canvasCopy || !canvasRef.current) return;
                      const ctxCopy = canvasCopy.getContext('2d');
                      if (ctxCopy) {
                        ctxCopy.clearRect(0,0,1280,720);
                        ctxCopy.drawImage(canvasRef.current, 0,0);
                      }
                    }}
                  />
                  <span className="absolute bottom-2 right-2 bg-black text-white text-[10px] px-1 font-mono rounded">
                    10:48
                  </span>
                </div>

                <div className={`p-4 rounded-b-xl flex gap-3 ${mockupTheme === 'dark' ? 'bg-[#0f0f0f]' : 'bg-white'}`}>
                  <div className="w-9 h-9 rounded-full bg-indigo-650 flex-shrink-0 flex items-center justify-center font-black text-xs text-white">
                    TBC
                  </div>
                  <div className="space-y-1">
                    <h4 className={`text-xs font-black leading-snug line-clamp-2 ${mockupTheme === 'dark' ? 'text-white' : 'text-zinc-900'}`}>
                      {prompt || 'How to build highly click-worthy content layouts automatically'}
                    </h4>
                    <p className={`text-[10px] ${mockupTheme === 'dark' ? 'text-zinc-400' : 'text-zinc-500'}`}>
                      Takakhan Tech • 84K views • 2 hours ago
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right side: Accordion Tabs containing dynamic layer tools */}
        <div className="xl:col-span-4 space-y-6">
          <div className="p-4 rounded-2xl bg-white/5 border border-white/10 flex justify-between gap-1">
            {[
              { id: 'layers', name: 'Layers', icon: Layers },
              { id: 'edit-chat', name: 'Chat AI', icon: BrainCircuit },
              { id: 'lab', name: 'Lab', icon: Sliders },
              { id: 'smart-assistant', name: ' CTR Helper', icon: Sparkles }
            ].map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all flex flex-col items-center gap-1 cursor-pointer ${activeTab === tab.id ? 'bg-indigo-600 text-white shadow' : 'text-slate-400 hover:text-slate-200'}`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{tab.name}</span>
                </button>
              );
            })}
          </div>

          <div className="p-6 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-xl shadow-2xl">
            {/* TAB CONTENT: LAYERS */}
            {activeTab === 'layers' && (
              <div className="space-y-5">
                <div className="flex justify-between items-center border-b border-white/10 pb-3">
                  <h3 className="font-bold text-sm text-slate-200 flex items-center gap-2">
                    <TypeIcon className="w-4 h-4 text-indigo-400" />
                    <span>Layer Customizer</span>
                  </h3>
                  <div className="flex gap-2">
                    <button
                      onClick={handleAddTextLayer}
                      className="px-2.5 py-1 bg-[#1e1b4b] hover:bg-indigo-900 text-indigo-300 font-mono text-[10px] rounded-lg border border-indigo-505 flex items-center gap-1 cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Text</span>
                    </button>
                    <button
                      onClick={() => handleDeleteLayer(selectedLayerId)}
                      className="p-1 bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 rounded-lg border border-rose-500/20 cursor-pointer"
                      disabled={layers.length <= 1}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {activeLayer && (
                  <div className="space-y-4">
                    {/* Layer Selector */}
                    <div className="space-y-1.5">
                      <label className="text-slate-500 text-[10px] font-mono tracking-widest font-bold">ACTIVE SELECTED LAYER</label>
                      <select
                        value={selectedLayerId}
                        onChange={(e) => setSelectedLayerId(e.target.value)}
                        className="w-full bg-black/45 border border-white/10 rounded-xl px-3 py-2 text-xs outline-none focus:border-indigo-500"
                      >
                        {layers.map((l, index) => (
                          <option key={l.id} value={l.id}>
                            Layer {index + 1}: {l.type === 'image' ? '[Cutout Face/Object]' : `"${l.text.substring(0, 15)}..."`}
                          </option>
                        ))}
                      </select>
                    </div>

                    {activeLayer.type === 'text' ? (
                      <>
                        <div className="space-y-1.5">
                          <label className="text-slate-500 text-[10px] font-mono tracking-widest font-bold">TEXT OVERLAY</label>
                          <input
                            type="text"
                            value={activeLayer.text}
                            onChange={(e) => updateActiveLayerProp('text', e.target.value)}
                            className="w-full bg-black/45 border border-white/10 rounded-xl px-3 py-2 text-xs outline-none"
                          />
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                          <div className="space-y-1.5">
                            <label className="text-slate-500 text-[10px] font-mono tracking-widest font-bold">FONT SIZE</label>
                            <input
                              type="range"
                              min={12}
                              max={120}
                              value={activeLayer.fontSize}
                              onChange={(e) => updateActiveLayerProp('fontSize', parseInt(e.target.value))}
                              className="w-full accent-indigo-505"
                            />
                          </div>

                          <div className="space-y-1.5">
                            <label className="text-slate-500 text-[10px] font-mono tracking-widest font-bold">BACKGROUND TILT</label>
                            <input
                              type="range"
                              min={-15}
                              max={15}
                              value={activeLayer.rotationAngle || 0}
                              onChange={(e) => updateActiveLayerProp('rotationAngle', parseInt(e.target.value))}
                              className="w-full accent-indigo-505"
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                          <div className="space-y-1.5">
                            <label className="text-slate-500 text-[10px] font-mono tracking-widest font-bold">STROKE WIDTH</label>
                            <input
                              type="range"
                              min={0}
                              max={15}
                              value={activeLayer.strokeWidth || 0}
                              onChange={(e) => updateActiveLayerProp('strokeWidth', parseInt(e.target.value))}
                              className="w-full accent-indigo-505"
                            />
                          </div>

                          <div className="space-y-1.5">
                            <label className="text-slate-500 text-[10px] font-mono tracking-widest font-bold">X POSITION</label>
                            <input
                              type="range"
                              min={0}
                              max={1280}
                              value={activeLayer.x}
                              onChange={(e) => updateActiveLayerProp('x', parseInt(e.target.value))}
                              className="w-full accent-indigo-505"
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                          <div className="space-y-1.5">
                            <label className="text-slate-500 text-[10px] font-mono tracking-widest font-bold">Y POSITION</label>
                            <input
                              type="range"
                              min={0}
                              max={720}
                              value={activeLayer.y}
                              onChange={(e) => updateActiveLayerProp('y', parseInt(e.target.value))}
                              className="w-full accent-indigo-505"
                            />
                          </div>

                          <div className="space-y-1.5">
                            <label className="text-slate-500 text-[10px] font-mono tracking-widest font-bold">TEXT COLOuR</label>
                            <div className="flex items-center gap-1">
                              <input
                                type="color"
                                value={activeLayer.color}
                                onChange={(e) => updateActiveLayerProp('color', e.target.value)}
                                className="w-10 h-7 bg-transparent border border-white/10 rounded cursor-pointer"
                              />
                              <input
                                type="text"
                                value={activeLayer.color}
                                onChange={(e) => updateActiveLayerProp('color', e.target.value)}
                                className="w-full bg-black/45 border border-white/10 rounded px-2 py-0.5 text-[10px] outline-none"
                              />
                            </div>
                          </div>
                        </div>

                        <div className="space-y-1.5">
                          <label className="text-slate-500 text-[10px] font-mono tracking-widest font-bold">COLOuR THEMES PRESETS</label>
                          <div className="flex gap-2">
                            {['#ffffff', '#facc15', '#ef4444', '#10b981', '#3b82f6', '#ec4899'].map((c) => (
                              <button
                                key={c}
                                onClick={() => updateActiveLayerProp('color', c)}
                                className="w-6 h-6 rounded border border-white/10 cursor-pointer"
                                style={{ backgroundColor: c }}
                              />
                            ))}
                          </div>
                        </div>
                      </>
                    ) : (
                      <>
                        <div className="grid grid-cols-2 gap-3">
                          <div className="space-y-1.5">
                            <label className="text-slate-500 text-[10px] font-mono tracking-widest font-bold">WIDTH SCALE</label>
                            <input
                              type="range"
                              min={50}
                              max={800}
                              value={activeLayer.width}
                              onChange={(e) => updateActiveLayerProp('width', parseInt(e.target.value))}
                              className="w-full accent-indigo-505"
                            />
                          </div>

                          <div className="space-y-1.5">
                            <label className="text-slate-500 text-[10px] font-mono tracking-widest font-bold">HEIGHT SCALE</label>
                            <input
                              type="range"
                              min={50}
                              max={800}
                              value={activeLayer.height}
                              onChange={(e) => updateActiveLayerProp('height', parseInt(e.target.value))}
                              className="w-full accent-indigo-505"
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                          <div className="space-y-1.5">
                            <label className="text-slate-500 text-[10px] font-mono tracking-widest font-bold">ROTATION TILT</label>
                            <input
                              type="range"
                              min={-45}
                              max={45}
                              value={activeLayer.rotationAngle || 0}
                              onChange={(e) => updateActiveLayerProp('rotationAngle', parseInt(e.target.value))}
                              className="w-full accent-indigo-505"
                            />
                          </div>

                          <div className="space-y-1.5">
                            <label className="text-slate-500 text-[10px] font-mono tracking-widest font-bold">GLOW ILLUMINATION</label>
                            <input
                              type="range"
                              min={0}
                              max={50}
                              value={activeLayer.shadowBlur || 0}
                              onChange={(e) => {
                                updateActiveLayerProp('shadowBlur', parseInt(e.target.value));
                                updateActiveLayerProp('shadowColor', cutoutGlowColor);
                              }}
                              className="w-full accent-indigo-505"
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                          <div className="space-y-1.5">
                            <label className="text-slate-500 text-[10px] font-mono tracking-widest font-bold">COLOuR GLOW</label>
                            <input
                              type="color"
                              value={activeLayer.shadowColor || '#ffffff'}
                              onChange={(e) => {
                                updateActiveLayerProp('shadowColor', e.target.value);
                                setCutoutGlowColor(e.target.value);
                              }}
                              className="w-full h-8 bg-black/45 border border-white/10 rounded cursor-pointer"
                            />
                          </div>

                          <div className="space-y-1.5">
                            <label className="text-slate-500 text-[10px] font-mono tracking-widest font-bold">X COORDINATE</label>
                            <input
                              type="range"
                              min={0}
                              max={1280}
                              value={activeLayer.x}
                              onChange={(e) => updateActiveLayerProp('x', parseInt(e.target.value))}
                              className="w-full accent-indigo-505"
                            />
                          </div>
                        </div>

                        <div className="space-y-1.5">
                          <label className="text-slate-500 text-[10px] font-mono tracking-widest font-bold">Y COORDINATE</label>
                          <input
                            type="range"
                            min={0}
                            max={720}
                            value={activeLayer.y}
                            onChange={(e) => updateActiveLayerProp('y', parseInt(e.target.value))}
                            className="w-full accent-indigo-505"
                          />
                        </div>
                      </>
                    )}
                  </div>
                )}
              </div>
            )}

            {/* TAB CONTENT: EDIT CHAT */}
            {activeTab === 'edit-chat' && (
              <div className="space-y-4">
                <div className="border-b border-white/10 pb-3">
                  <h3 className="font-bold text-sm text-slate-200 flex items-center gap-2">
                    <BrainCircuit className="w-4 h-4 text-indigo-400" />
                    <span>Chat Graphic Refiner</span>
                  </h3>
                  <p className="text-[11px] text-slate-400 mt-1 leading-normal">
                    Instruct Gemini to modify your composition layout based on text instructions (e.g. "make background hot pink", "add caution badge below content").
                  </p>
                </div>

                <div className="space-y-3">
                  <textarea
                    value={chatInstruction}
                    onChange={(e) => setChatInstruction(e.target.value)}
                    placeholder="e.g. Add a text layer saying SECRETS with yellow text, and add a heavy cinematic vignetting border..."
                    rows={4}
                    className="w-full bg-black/45 border border-white/10 rounded-xl p-3 text-xs placeholder-slate-500 outline-none focus:border-indigo-500"
                  />

                  <button
                    onClick={handleEditWithChatInstruction}
                    disabled={editingWithChat || !chatInstruction}
                    className="w-full py-2.5 bg-indigo-650 hover:bg-indigo-600 disabled:opacity-30 disabled:pointer-events-none text-white text-xs font-bold rounded-xl flex items-center justify-center gap-2 transition-all cursor-pointer"
                  >
                    {editingWithChat ? (
                      <>
                        <RefreshCw className="w-4 h-4 animate-spin" />
                        <span>AI Co-Pilot is refining layers...</span>
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-4 h-4" />
                        <span>Refine Design with Chat Assist</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}

            {/* TAB CONTENT: ADVANCED LAB */}
            {activeTab === 'lab' && (
              <div className="space-y-5">
                <div className="border-b border-white/10 pb-3">
                  <h3 className="font-bold text-sm text-slate-200 flex items-center gap-2">
                    <Sliders className="w-4 h-4 text-indigo-400" />
                    <span>Creative Lab Studio</span>
                  </h3>
                </div>

                {/* Face Cutout Section */}
                <div className="space-y-2 pb-4 border-b border-white/5">
                  <label className="text-slate-300 text-[11px] font-mono font-bold uppercase tracking-wider flex items-center gap-1">
                    <GlowIcon className="w-3.5 h-3.5 text-purple-400" />
                    <span>Subject Cutout Generator</span>
                  </label>
                  <p className="text-[10px] text-slate-400 leading-normal">
                    Upload portrait selfie, face, or logo; our background remover cuts it cleanly & projects it onto your active canvas layers!
                  </p>

                  <div className="flex gap-2">
                    <button
                      onClick={() => cutoutInputRef.current?.click()}
                      disabled={processingCutout}
                      className="px-3.5 py-2 bg-indigo-500/10 hover:bg-indigo-500/20 border border-indigo-505 text-indigo-300 text-xs font-bold rounded-xl flex-1 flex items-center justify-center gap-2 cursor-pointer transition-all disabled:opacity-40"
                    >
                      {processingCutout ? (
                        <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                      ) : (
                        <Crop className="w-3.5 h-3.5" />
                      )}
                      <span>Run Subject Cutout</span>
                    </button>
                    <input
                      ref={cutoutInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handleCutoutImageUpload}
                      className="hidden"
                    />
                  </div>
                </div>

                {/* Filters Enhancement Sliders */}
                <div className="space-y-4">
                  <label className="text-slate-300 text-[11px] font-mono font-bold uppercase tracking-wider flex items-center gap-1">
                    <Sliders className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Background Color Enhancements</span>
                  </label>

                  <div className="space-y-3">
                    <div className="space-y-1">
                      <div className="flex justify-between text-[10px] font-mono text-slate-400">
                        <span>BRIGHTNESS</span>
                        <span>{Math.round(enhancements.brightness * 100)}%</span>
                      </div>
                      <input
                        type="range"
                        min="0.5"
                        max="2.0"
                        step="0.05"
                        value={enhancements.brightness}
                        onChange={(e) => setEnhancements({ ...enhancements, brightness: parseFloat(e.target.value) })}
                        className="w-full h-1.5 bg-black/45 rounded-lg appearance-none cursor-pointer accent-emerald-500"
                      />
                    </div>

                    <div className="space-y-1">
                      <div className="flex justify-between text-[10px] font-mono text-slate-400">
                        <span>CONTRAST</span>
                        <span>{Math.round(enhancements.contrast * 100)}%</span>
                      </div>
                      <input
                        type="range"
                        min="0.5"
                        max="2.0"
                        step="0.05"
                        value={enhancements.contrast}
                        onChange={(e) => setEnhancements({ ...enhancements, contrast: parseFloat(e.target.value) })}
                        className="w-full h-1.5 bg-black/45 rounded-lg appearance-none cursor-pointer accent-emerald-500"
                      />
                    </div>

                    <div className="space-y-1">
                      <div className="flex justify-between text-[10px] font-mono text-slate-400">
                        <span>SATURATION</span>
                        <span>{Math.round(enhancements.saturation * 100)}%</span>
                      </div>
                      <input
                        type="range"
                        min="0.5"
                        max="2.5"
                        step="0.05"
                        value={enhancements.saturation}
                        onChange={(e) => setEnhancements({ ...enhancements, saturation: parseFloat(e.target.value) })}
                        className="w-full h-1.5 bg-black/45 rounded-lg appearance-none cursor-pointer accent-emerald-500"
                      />
                    </div>

                    <div className="space-y-1">
                      <div className="flex justify-between text-[10px] font-mono text-slate-400">
                        <span>BLUR BLENDING</span>
                        <span>{enhancements.blur}px</span>
                      </div>
                      <input
                        type="range"
                        min="0"
                        max="25"
                        step="1"
                        value={enhancements.blur}
                        onChange={(e) => setEnhancements({ ...enhancements, blur: parseInt(e.target.value) })}
                        className="w-full h-1.5 bg-black/45 rounded-lg appearance-none cursor-pointer accent-emerald-500"
                      />
                    </div>
                  </div>

                  <div className="pt-2">
                    <button
                      onClick={() => setBgImageUrl('https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1280&h=720&q=80')}
                      className="w-full py-1.5 border border-white/5 hover:border-white/10 hover:bg-white/5 text-[10px] font-mono text-slate-400 rounded-lg cursor-pointer"
                    >
                      Reset Backdrop defaults
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* TAB CONTENT: SMART CTR ASSISTANT */}
            {activeTab === 'smart-assistant' && (
              <div className="space-y-4">
                <div className="border-b border-white/10 pb-3 flex items-center justify-between">
                  <h3 className="font-bold text-sm text-slate-200 flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-yellow-400 animate-pulse" />
                    <span>AI Creator Copywriter</span>
                  </h3>
                  <span className="px-2 py-0.5 bg-indigo-500/10 border border-indigo-502/20 text-indigo-400 text-[10px] font-mono rounded">
                    CTR Score: {aiSuggestions.score}%
                  </span>
                </div>

                <div className="space-y-3.5">
                  {/* Titles */}
                  <div className="space-y-1.5">
                    <span className="text-[10px] text-slate-500 font-mono font-extrabold uppercase">SUGGESTED CTR TEXT OVERLAYS</span>
                    <div className="space-y-1.5">
                      {aiSuggestions.titles.map((t, idx) => (
                        <button
                          key={idx}
                          onClick={() => {
                            const id = `l_suggest_${idx}_${Date.now()}`;
                            setLayers(prev => [...prev, {
                              type: 'text',
                              id,
                              text: t,
                              x: 640,
                              y: 280,
                              fontSize: 54,
                              color: '#ffffff',
                              fontFamily: 'Impact',
                              align: 'center',
                              fontWeight: '900',
                              strokeColor: '#000005',
                              strokeWidth: 7,
                              rotationAngle: -3
                            }]);
                            setSelectedLayerId(id);
                          }}
                          className="w-full text-left p-2.5 bg-black/25 hover:bg-black/45 text-xs text-slate-300 hover:text-white rounded-xl border border-white/5 hover:border-white/15 transition-all truncate flex justify-between items-center group cursor-pointer"
                        >
                          <span>{t}</span>
                          <ArrowRight className="w-3 h-3 text-slate-500 group-hover:text-white transition-colors" />
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Themes palette */}
                  <div className="space-y-2">
                    <span className="text-[10px] text-slate-500 font-mono font-extrabold uppercase">SUGGESTED DYNAMIC PALETTES</span>
                    <div className="flex gap-2">
                      {aiSuggestions.trendingPalette.map((col, idx) => (
                        <button
                          key={idx}
                          onClick={() => handleApplyDirectPalette([col, '#ffffff'])}
                          className="w-8 h-8 rounded-lg border border-white/10 relative group cursor-pointer"
                          style={{ backgroundColor: col }}
                          title={`Paint active layers color to ${col}`}
                        />
                      ))}
                    </div>
                  </div>

                  {/* Viral advice */}
                  <div className="p-3.5 rounded-xl bg-indigo-950/20 border border-indigo-502/10">
                    <p className="text-[10px] text-indigo-400 font-mono font-bold uppercase tracking-wider flex items-center gap-1">
                      <HelpCircle className="w-3.5 h-3.5 text-indigo-400" />
                      <span>CTR EXPERT ANALYSIS</span>
                    </p>
                    <p className="text-[11px] text-slate-3 w-full italic leading-relaxed mt-1 text-slate-400">
                      "{aiSuggestions.tips}"
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Persistent History session vault list */}
      {localHistory.length > 0 && (
        <div className="mt-20 border-t border-white/10 pt-10">
          <div className="flex items-center gap-2 mb-6">
            <History className="w-5 h-5 text-indigo-400" />
            <h3 className="text-xl font-bold">Previous Creative Drafts</h3>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {localHistory.map((item) => (
              <div
                key={item.id}
                className="group relative rounded-xl border border-white/15 bg-white/5 overflow-hidden shadow transition-all hover:border-indigo-505 flex flex-col justify-between"
              >
                <div className="relative aspect-video bg-black overflow-hidden select-none">
                  <img src={item.previewUrl} className="w-full h-full object-cover transition-transform group-hover:scale-105" />
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 flex items-center justify-center gap-2 transition-opacity">
                    <button
                      onClick={() => handleReloadFromHistory(item)}
                      className="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-505 text-white font-black text-[10px] rounded flex items-center gap-1 cursor-pointer"
                      title="Load this composition structure to the studio editor"
                    >
                      <FolderOpen className="w-3 h-3" />
                      <span>Restore</span>
                    </button>
                    <button
                      onClick={() => {
                        const updated = localHistory.filter(h => h.id !== item.id);
                        setLocalHistory(updated);
                        localStorage.setItem('tbc_thumbnail_vault', JSON.stringify(updated));
                      }}
                      className="p-1.5 bg-rose-600 hover:bg-rose-505 text-white text-[10px] rounded cursor-pointer"
                    >
                      <Trash2 className="w-3 h-3" />
                    </button>
                  </div>
                </div>
                <div className="p-3">
                  <h4 className="text-xs font-black truncate text-slate-200">{item.name}</h4>
                  <p className="text-[9px] text-slate-500 font-mono mt-0.5">{item.backgroundPrompt.substring(0, 32)}...</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
