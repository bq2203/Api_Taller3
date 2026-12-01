import json
import urllib.error
import urllib.request

from django.conf import settings
from django.http import JsonResponse
from django.shortcuts import render
from django.views.decorators.csrf import csrf_exempt
from django.views.decorators.http import require_GET, require_POST

TRAIN_MIN = 70
TRAIN_MAX = 150


def index(request):
    contexto = {
        "train_min": TRAIN_MIN,
        "train_max": TRAIN_MAX,
        "opciones": [70, 90, 110, 130, 150],
        "programa": "Análisis y Desarrollo de Software",
        "ambiente": "703",
        "autor": "Braian David Quintero Solarte",
    }
    return render(request, "predictor/index.html", contexto)


def _llamar_fastapi(ruta, payload=None):
    """Reenvía la petición a FastAPI y devuelve (status, dict)."""
    url = f"{settings.FASTAPI_URL}{ruta}"
    data = json.dumps(payload).encode() if payload is not None else None
    req = urllib.request.Request(
        url,
        data=data,
        method="POST" if payload is not None else "GET",
        headers={"Content-Type": "application/json"},
    )
    try:
        with urllib.request.urlopen(req, timeout=15) as resp:
            return resp.status, json.loads(resp.read().decode() or "{}")
    except urllib.error.HTTPError as e:
        try:
            body = json.loads(e.read().decode())
        except Exception:
            body = {"detail": "Error en la API."}
        return e.code, body
    except Exception:
        return 502, {"detail": "No se pudo conectar con la API de FastAPI."}


@require_GET
def status(request):
    code, body = _llamar_fastapi("/")
    return JsonResponse(body, status=code)


@csrf_exempt  # calculadora pública, sin sesión ni datos sensibles
@require_POST
def predict(request):
    try:
        payload = json.loads(request.body or "{}")
    except json.JSONDecodeError:
        return JsonResponse({"detail": "JSON inválido."}, status=400)
    code, body = _llamar_fastapi("/predict", payload)
    return JsonResponse(body, status=code)
