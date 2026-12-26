# Set up local voice

Voice runs on LiquidAI's LFM3 Omni model, through llama.cpp's `llama-server`,
on your own computer. It listens only after you click the control. Your audio
stays in memory on your computer and is never sent to a cloud service. Only the
words it heard go on to Voyager.

In 0.1 you install the voice files by hand. The model files are about 1.4 GB.
The model is under the LFM Open License v1.0, which is on the model's Hugging
Face page. Read the licence before you download. Its commercial use rights
depend on revenue. The licence sets a threshold of "annual revenue of 10
million United States dollars ($10,000,000) or more". It says that commercial
use by a company or other legal entity that exceeds the threshold "is not
licensed under this Agreement".

The app looks for the voice files in `~/.cache/voyager/voice/omni/`, the voice
folder. If `XDG_CACHE_HOME` is set to an absolute path, the voice folder is
`$XDG_CACHE_HOME/voyager/voice/omni/` instead.

1. Get `llama-server` from llama.cpp, build b12242 or newer, and copy it and
   the libraries that come with it into the voice folder. To leave a build
   where it is, set `VOYAGER_OMNI_SERVER` to the full path of its
   `llama-server` instead. Pick the kind of build by where the model runs.
   - Without a graphics card, use a CPU release build for Linux. In build
     b12242 it takes about 46 MB.
   - For an NVIDIA card, use a CUDA build. A CUDA build from the release page
     also needs the page's CUDA runtime bundle of the same CUDA version, unless
     the CUDA runtime is already installed. CUDA 12.8 worked with NVIDIA driver
     580, and the build and its bundle took about 1.1 GB. To build from source,
     run `cmake -B build -DGGML_CUDA=ON` and then
     `cmake --build build --config Release`.
   - For another graphics card, use a release build for Linux that uses
     Vulkan.
2. Download `LFM3-Omni-2B-Q4_K_M.gguf` and `mmproj-LFM3-Omni-2B-Q4_K_M.gguf`
   from [LiquidAI/LFM3-Omni-2B-GGUF](https://huggingface.co/LiquidAI/LFM3-Omni-2B-GGUF)
   and put them in the voice folder. The app also finds them in the Hugging
   Face cache.
3. Install `parec` and `paplay`. The `pulseaudio-utils` package has both.
4. With a GPU build, start the app with `VOYAGER_OMNI_GPU_LAYERS=999` set, for
   example `VOYAGER_OMNI_GPU_LAYERS=999 voyager start` after you quit it. The
   default, 0, runs the model on the processor, and a CPU build always does.
5. Click the avatar's voice control. The app looks for the voice files once,
   when it starts. If a file is missing, the control stays off, and holding the
   pointer over it names the missing parts. Add them, then restart the app.

By default you can talk over Voyager's reply only when you wear headphones.
Set `VOYAGER_VOICE_TALK_OVER` to `on` or `off` to choose for yourself.
[Local voice](https://github.com/isaacasamoah/voyagershell/blob/main/docs/voice.md) explains how hearing and speaking work, and
[Where the files are found](https://github.com/isaacasamoah/voyagershell/blob/main/docs/voice.md#where-the-files-are-found) lists
every voice setting.
