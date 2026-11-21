import logging
import re

from django import forms
from PIL import Image

from .versions import is_supported_version, latest_release_version, version_choices

logger = logging.getLogger(__name__)

# App/company names are interpolated into single/double-quoted bash sed
# scripts in every generator workflow: & \ | corrupt the substitution
# silently, ' " $ ` break shell quoting, CR/LF break sed addressing.
UNSAFE_NAME_CHARS = re.compile(r'[&\\|\'"$`\r\n]')
# Passed to allow_custom_update.py: a 32-byte ed25519 public key, base64 or hex.
UPDATE_PUBLIC_KEY = re.compile(r'[A-Za-z0-9+/]{43}=|[0-9a-fA-F]{64}')
# Interpolated into the workflow's version sed; the custom update flow compares x.y.z+build.
APP_VERSION = re.compile(r'[0-9]+\.[0-9]+\.[0-9]+(\+[0-9]+)?')

# Theme colours are interpolated into 0xAARRGGBB Dart literals by the
# workflow patch. Accept the same forms a user types in a colour picker, but
# only ever forward a canonical #RRGGBB (blank means "stock RustDesk colour").
HEX_COLOR_RE = re.compile(r'^#?[0-9A-Fa-f]{6}$')

class VersionChoiceField(forms.ChoiceField):
    """ChoiceField backed by the official RustDesk releases.

    The choices are refreshed from GitHub, but validation accepts any release
    tag of 1.5.0 or newer.  That keeps a submission valid when the lookup was
    stale or unavailable while the page was open.
    """

    def valid_value(self, value):
        return is_supported_version(value)

class GenerateForm(forms.Form):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)
        # Choices are fetched (and cached) from the official releases so new
        # versions show up without a code change. The default is the newest
        # stable release, never a pre-release or master.
        version_field = self.fields['version']
        version_field.choices = version_choices()
        version_field.initial = latest_release_version()

    sh_secret_field = forms.CharField(required=False)
    #Platform
    platform = forms.ChoiceField(choices=[('windows','Windows 64Bit'),('windows-x86','Windows 32Bit'),('linux','Linux'),('android','Android'),('macos','macOS')], initial='windows')
    version = VersionChoiceField(
        choices=[],
        initial='',
        help_text=(
            "Versions come from the official RustDesk releases, and "
            "pre-releases are marked. 'master' is the development version "
            "(nightly build) with the latest features but may be less stable."
        ),
    )
    delayFix = forms.BooleanField(initial=True, required=False)

    #General
    exename = forms.CharField(label="Name for EXE file", required=True)
    appname = forms.CharField(label="Custom App Name", required=False)
    direction = forms.ChoiceField(widget=forms.RadioSelect, choices=[
        ('incoming', 'Incoming Only'),
        ('outgoing', 'Outgoing Only'),
        ('both', 'Bidirectional')
    ], initial='both')
    installation = forms.ChoiceField(label="Disable Installation", choices=[
        ('installationY', 'No, enable installation'),
        ('installationN', 'Yes, DISABLE installation')
    ], initial='installationY')
    settings = forms.ChoiceField(label="Disable Settings", choices=[
        ('settingsY', 'No, enable settings'),
        ('settingsN', 'Yes, DISABLE settings')
    ], initial='settingsY')
    androidappid = forms.CharField(label="Custom Android App ID (installed identity; leave blank to use com.carriez.flutter_hbb)", required=False)

    #Custom Server
    serverIP = forms.CharField(label="Host", required=False)
    serverPort = forms.CharField(label="Port", required=False)
    apiServer = forms.CharField(label="API Server", required=False)
    key = forms.CharField(label="Key", required=False)
    urlLink = forms.CharField(label="Custom URL for links", required=False)
    downloadLink = forms.CharField(label="Custom URL for downloading new versions", required=False)
    compname = forms.CharField(label="Company name",required=False)

    #Remote config center (rustdesk-config-server) —— 运行时下发 host/key/api + 自定义更新
    configServer = forms.CharField(label="Config Server URL (rustdesk-config-server)", required=False)
    configToken = forms.CharField(label="Config Server Token", required=False)
    update_public_key = forms.CharField(label="Update Public Key", required=False)
    app_version = forms.CharField(label="Custom App Version", required=False)

    #Visual
    iconfile = forms.FileField(label="Custom App Icon (in .png format)", required=False, widget=forms.FileInput(attrs={'accept': 'image/png'}))
    logofile = forms.FileField(label="Custom App Logo (in .png format)", required=False, widget=forms.FileInput(attrs={'accept': 'image/png'}))
    privacyfile = forms.FileField(label="Custom privacy screen (in .png format)", required=False, widget=forms.FileInput(attrs={'accept': 'image/png'}))
    iconbase64 = forms.CharField(required=False)
    logobase64 = forms.CharField(required=False)
    privacybase64 = forms.CharField(required=False)
    theme = forms.ChoiceField(choices=[
        ('light', 'Light'),
        ('dark', 'Dark'),
        ('system', 'Follow System')
    ], initial='system')
    themeDorO = forms.ChoiceField(choices=[('default', 'Default'),('override', 'Override')], initial='default')
    # Blank = keep the stock RustDesk colour. The workflows apply these to the
    # Flutter theme via .github/patches/themeColors.py.
    themeColor = forms.CharField(
        label="Accent color", required=False,
        widget=forms.TextInput(attrs={
            'placeholder': '#0071FF (stock)', 'class': 'hex-color',
            'spellcheck': 'false', 'autocomplete': 'off',
        }))
    themeSurfaceLight = forms.CharField(
        label="Light surface color", required=False,
        widget=forms.TextInput(attrs={
            'placeholder': '#EFEFF2 (stock)', 'class': 'hex-color',
            'spellcheck': 'false', 'autocomplete': 'off',
        }))
    themeSurfaceDark = forms.CharField(
        label="Dark surface color", required=False,
        widget=forms.TextInput(attrs={
            'placeholder': '#18191E (stock)', 'class': 'hex-color',
            'spellcheck': 'false', 'autocomplete': 'off',
        }))
    themeMeColor = forms.CharField(
        label="ID / \u201cme\u201d color", required=False,
        widget=forms.TextInput(attrs={
            'placeholder': '#21790B (stock)', 'class': 'hex-color',
            'spellcheck': 'false', 'autocomplete': 'off',
        }))

    #Security
    passApproveMode = forms.ChoiceField(choices=[('password','Accept sessions via password'),('click','Accept sessions via click'),('password-click','Accepts sessions via both')],initial='password-click')
    verificationMethod = forms.ChoiceField(choices=[('use-permanent-password','Use permanent password only'),('use-both-passwords','Use both passwords'),('use-temporary-password','Use one-time password')],initial='use-both-passwords', required=False)
    permanentPassword = forms.CharField(widget=forms.PasswordInput(), required=False)
    #runasadmin = forms.ChoiceField(choices=[('false','No'),('true','Yes')], initial='false')
    denyLan = forms.BooleanField(initial=False, required=False)
    enableDirectIP = forms.BooleanField(initial=False, required=False)
    #ipWhitelist = forms.BooleanField(initial=False, required=False)
    autoClose = forms.BooleanField(initial=False, required=False)

    #Permissions
    permissionsType = forms.ChoiceField(choices=[('custom', 'Custom'),('full', 'Full Access'),('view','Screen share')], initial='custom')
    enableKeyboard =  forms.BooleanField(initial=True, required=False)
    enableClipboard = forms.BooleanField(initial=True, required=False)
    enableFileTransfer = forms.BooleanField(initial=True, required=False)
    enableAudio = forms.BooleanField(initial=True, required=False)
    enableTCP = forms.BooleanField(initial=True, required=False)
    enableRemoteRestart = forms.BooleanField(initial=True, required=False)
    enableRecording = forms.BooleanField(initial=True, required=False)
    enableBlockingInput = forms.BooleanField(initial=True, required=False)
    enableRemoteModi = forms.BooleanField(initial=False, required=False)
    hidecm = forms.BooleanField(initial=False, required=False)
    enablePrinter = forms.BooleanField(initial=True, required=False)
    enableCamera = forms.BooleanField(initial=True, required=False)
    enableTerminal = forms.BooleanField(initial=True, required=False)

    #Other
    removeWallpaper = forms.BooleanField(initial=True, required=False)

    allowDrmCapture = forms.BooleanField(
        label="Allow DRM screen capture (Linux/Wayland)",
        initial=False,
        required=False,
        help_text=(
            "RustDesk 1.5.4+ only. Forces allow-drm-capture=Y in the client, so "
            "Wayland sessions skip the screen-sharing prompt and can capture "
            "the login screen. Has no effect on builds without the DRM backend."
        ),
    )

    defaultManual = forms.CharField(widget=forms.Textarea, required=False)
    overrideManual = forms.CharField(widget=forms.Textarea, required=False)

    #custom added features
    xOffline = forms.BooleanField(initial=False, required=False)
    removeNewVersionNotif = forms.BooleanField(initial=False, required=False)

    def clean_iconfile(self):
        logger.info("checking icon")
        image = self.cleaned_data['iconfile']
        if image:
            try:
                # Open the image using Pillow
                img = Image.open(image)

                # Check if the image is a PNG (optional, but good practice)
                if img.format != 'PNG':
                    raise forms.ValidationError("Only PNG images are allowed.")

                # Get image dimensions
                width, height = img.size

                # Check for square dimensions
                if width != height:
                    raise forms.ValidationError("Custom App Icon dimensions must be square.")
                
                return image
            except OSError:  # Handle cases where the uploaded file is not a valid image
                raise forms.ValidationError("Invalid icon file.")
            except Exception as e: # Catch any other image processing errors
                raise forms.ValidationError(f"Error processing icon: {e}")

    def _reject_unsafe_name_chars(self, field):
        value = self.cleaned_data.get(field, '')
        if value and UNSAFE_NAME_CHARS.search(value):
            raise forms.ValidationError(
                "Contains characters unsupported in build scripts "
                "(& \\ | ' \" $ `, newlines)."
            )
        return value

    def clean_appname(self):
        return self._reject_unsafe_name_chars('appname')

    def clean_compname(self):
        return self._reject_unsafe_name_chars('compname')

    def clean_update_public_key(self):
        value = self.cleaned_data.get('update_public_key', '')
        if value and not UPDATE_PUBLIC_KEY.fullmatch(value):
            raise forms.ValidationError("Must be a 32-byte ed25519 public key in base64 or hex.")
        return value

    def clean_app_version(self):
        value = self.cleaned_data.get('app_version', '')
        if value and not APP_VERSION.fullmatch(value):
            raise forms.ValidationError("Must look like 1.5.3 or 1.5.3+1.")
        return value

    def clean_verificationMethod(self):
        return self.cleaned_data.get('verificationMethod') or 'use-both-passwords'

    def _clean_hex_color(self, field):
        """Accept #RRGGBB or RRGGBB; return canonical #RRGGBB or ''."""
        value = (self.cleaned_data.get(field) or '').strip()
        if not value:
            return ''
        if not HEX_COLOR_RE.match(value):
            raise forms.ValidationError(
                "Enter a 6-digit hex color such as #0071FF, or leave it blank "
                "for the stock RustDesk color."
            )
        return '#' + value.lstrip('#').upper()

    def clean_themeColor(self):
        return self._clean_hex_color('themeColor')

    def clean_themeSurfaceLight(self):
        return self._clean_hex_color('themeSurfaceLight')

    def clean_themeSurfaceDark(self):
        return self._clean_hex_color('themeSurfaceDark')

    def clean_themeMeColor(self):
        return self._clean_hex_color('themeMeColor')
