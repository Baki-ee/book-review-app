from rest_framework import serializers
from .models import Book


class BookSerializer(serializers.ModelSerializer):
    class Meta:
        model = Book
        fields = "__all__"

    # ✅ Custom validation logic
    def validate_title(self, value):
        if value.upper() == "COKE":
            raise serializers.ValidationError("❌ No Coke allowed!")
        return value

    def validate(self, data):
        if data.get("pages", 0) > 200 and data.get("quantity", 0) > 200:
            raise serializers.ValidationError(
                "📚 No one reads books that long!")
        return data
