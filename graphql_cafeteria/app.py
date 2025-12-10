from flask import Flask, request, jsonify
from ariadne import QueryType, make_executable_schema, graphql_sync
from ariadne.explorer import ExplorerGraphiQL
import json

# Charger le menu
with open("menu.json") as f:
    menu_data = json.load(f)

type_defs = """
type Mutation {
    addMenu(day: String!, type: String!, name: String!, price: Float!): Menu
}

type Menu {
    id: Int
    day: String
    type: String
    name: String
    price: Float
}

type Query {
    menus(day: String, type: String): [Menu]
    promotions: [Menu]
}
"""
from ariadne import MutationType
mutation = MutationType()

@mutation.field("addMenu")
def resolve_add_menu(_, info, day, type, name, price):
    new_item = {
        "id": len(menu_data) + 1,
        "day": day,
        "type": type,
        "name": name,
        "price": price
    }
    menu_data.append(new_item)
    with open("menu.json", "w") as f:
        json.dump(menu_data, f, indent=4)
    return new_item

schema = make_executable_schema(type_defs, [query, mutation])

query = QueryType()
@query.field("averagePrice")
def resolve_avg(_, info, type=None):
    items = [m for m in menu_data if not type or m["type"] == type]
    return sum(m["price"] for m in items) / len(items) if items else 0

@query.field("menus")
def resolve_menus(_, info, day=None, type=None):
    results = menu_data
    if day:
        results = [m for m in results if m["day"] == day]
    if type:
        results = [m for m in results if m["type"] == type]
    return results

@query.field("promotions")
def resolve_promotions(_, info):
    return [m for m in menu_data if m.get("type") == "Special"]

schema = make_executable_schema(type_defs, query)

app = Flask(__name__)
graphiql = ExplorerGraphiQL()

@app.route("/graphql", methods=["GET"])
def graphql_playground():
    return graphiql.html(None), 200

@app.route("/graphql", methods=["POST"])
def graphql_server():
    data = request.get_json()
    success, result = graphql_sync(schema, data, context_value=request, debug=True)
    return jsonify(result)

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5003)
