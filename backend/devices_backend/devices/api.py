from django.shortcuts import get_object_or_404
from ninja import NinjaAPI

from .models import Device, Location
from .schemas import (
    DeviceCreateSchema,
    DeviceLocationPatch,
    DeviceSchema,
    Error,
    LocationSchema,
)

api = NinjaAPI()


@api.get("devices/", response=list[DeviceSchema])
def get_devices(request):
    devices = Device.objects.all()
    return devices


@api.get("devices/{slug}/", response=DeviceSchema)
def get_device(request, slug: str):
    device = get_object_or_404(Device, slug=slug)
    return device


@api.post("devices/", response={200: DeviceSchema, 404: Error})
def create_device(request, device: DeviceCreateSchema):
    device_data = device.model_dump()

    if device.location_id:
        try:
            location = Location.objects.get(id=device.location_id)
            device_data["location"] = location
            del device_data["location_id"]
        except Location.DoesNotExist:
            return 404, {"message": "Location does not exist"}

    device_model = Device.objects.create(**device_data)
    return device_model


@api.delete("devices/{device_slug}", response=DeviceSchema)
def delete_device(request, device_slug: str):
    device = get_object_or_404(Device, slug=device_slug)
    device.delete()
    return device


@api.get("locations/", response=list[LocationSchema])
def get_locations(request):
    locations = Location.objects.all()
    return locations


@api.post(
    "devices/{device_slug}/set-location", response={200: DeviceSchema, 404: Error}
)
def update_device_location(request, device_slug: str, location: DeviceLocationPatch):
    device = get_object_or_404(Device, slug=device_slug)

    if location.location_id:
        device.location = get_object_or_404(Location, id=location.location_id)
    else:
        device.location = None
    device.save()
    return device
